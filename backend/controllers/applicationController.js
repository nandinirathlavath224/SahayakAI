
const pool = require("../config/db");

const ALLOWED_STATUSES = [
  "draft",
  "submitted",
  "under_review",
  "approved",
  "rejected"
];

// ==========================================
// PARSE DOCUMENT REQUIREMENTS
// ==========================================

const parseDocuments = (documentsRequired) => {
  if (!documentsRequired || typeof documentsRequired !== "string") {
    return [];
  }

  const cleanedText = documentsRequired.trim();

  if (
    /^No (universal beneficiary|separate beneficiary|individual beneficiary)/i.test(
      cleanedText
    )
  ) {
    return [];
  }

  const textWithoutNote = cleanedText.replace(
    /\.?\s*Additional documents may be required.*$/i,
    ""
  );

  if (/^Aadhaar details,\s*caste certificate/i.test(textWithoutNote)) {
    return textWithoutNote
      .replace(/\.$/, "")
      .split(",")
      .map((document) => document.trim())
      .filter(Boolean)
      .flatMap((document) =>
        document.split(/\s+and\s+(?=bank account)/i)
      )
      .map((document) => document.trim())
      .filter(Boolean);
  }

  const documents = [];
  let currentDocument = "";
  let parenthesesDepth = 0;

  for (const character of textWithoutNote) {
    if (character === "(") {
      parenthesesDepth++;
    } else if (character === ")") {
      parenthesesDepth = Math.max(0, parenthesesDepth - 1);
    }

    if (
      (character === ";" || character === "\n" || character === "|") &&
      parenthesesDepth === 0
    ) {
      if (currentDocument.trim()) {
        documents.push(currentDocument.trim());
      }

      currentDocument = "";
    } else {
      currentDocument += character;
    }
  }

  if (currentDocument.trim()) {
    documents.push(currentDocument.trim());
  }

  return documents;
};


// ==========================================
// 1. GET ALL APPLICATIONS
// ==========================================

const getApplications = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
          a.id,
          a.user_id,
          a.scheme_id,
          a.status,
          a.application_reference,
          a.notes,
          a.created_at,
          a.updated_at,
          TO_CHAR(a.application_deadline, 'YYYY-MM-DD') AS application_deadline,

          s.name AS scheme_name,
          s.category AS scheme_category,
          s.source_url AS source_url,

          COUNT(ad.id)::INTEGER AS total_documents,

          COUNT(ad.id) FILTER (
            WHERE ad.is_completed = TRUE
          )::INTEGER AS completed_documents,

          CASE
            WHEN COUNT(ad.id) > 0 THEN
              ROUND(
                COUNT(ad.id) FILTER (
                  WHERE ad.is_completed = TRUE
                ) * 100.0 / COUNT(ad.id)
              )::INTEGER
            ELSE 0
          END AS progress_percentage

       FROM applications a

       JOIN schemes s
         ON s.id = a.scheme_id

       LEFT JOIN application_documents ad
         ON ad.application_id = a.id

       WHERE a.user_id = $1

       GROUP BY
         a.id,
         s.name,
         s.category,
         s.source_url

       ORDER BY a.created_at DESC`,
      [userId]
    );

    return res.status(200).json({
      success: true,
      applications: result.rows
    });

  } catch (error) {
    console.error("Get applications error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve applications."
    });
  }
};


// ==========================================
// 2. CREATE NEW APPLICATION
// ==========================================

const createApplication = async (req, res) => {
  let client;
  let transactionStarted = false;

  try {
    const userId = req.user.id;

    const {
      scheme_id,
      application_reference,
      notes
    } = req.body;

    if (
      !scheme_id ||
      !Number.isInteger(Number(scheme_id)) ||
      Number(scheme_id) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid government scheme."
      });
    }

    client = await pool.connect();

    const schemeResult = await client.query(
      `SELECT id, name, documents_required, source_url
       FROM schemes
       WHERE id = $1 AND is_active = TRUE`,
      [scheme_id]
    );

    if (schemeResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Government scheme not found."
      });
    }

    const scheme = schemeResult.rows[0];

    const reference = application_reference
      ? String(application_reference).trim()
      : null;

    const applicationNotes = notes
      ? String(notes).trim()
      : null;

    const documents = parseDocuments(scheme.documents_required);

    await client.query("BEGIN");
    transactionStarted = true;

    const result = await client.query(
      `INSERT INTO applications
       (user_id, scheme_id, status, application_reference, notes)
       VALUES ($1, $2, 'draft', $3, $4)
       RETURNING *`,
      [userId, scheme_id, reference, applicationNotes]
    );

    const application = result.rows[0];

    await client.query(
      `INSERT INTO application_updates
       (application_id, status, message)
       VALUES ($1, $2, $3)`,
      [
        application.id,
        "draft",
        "Application tracking record created."
      ]
    );

    // Create document checklist.
    for (const document of documents) {
      await client.query(
        `INSERT INTO application_documents
         (application_id, document_name)
         VALUES ($1, $2)
         ON CONFLICT (application_id, document_name)
         DO NOTHING`,
        [application.id, document]
      );
    }

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(201).json({
      success: true,
      message: "Application and document checklist created successfully!",
      application: {
        ...application,
        scheme_name: scheme.name,
        source_url: scheme.source_url,
        total_documents: documents.length,
        completed_documents: 0,
        progress_percentage: 0
      }
    });

  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }

    console.error("Create application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create application."
    });

  } finally {
    if (client) client.release();
  }
};


// ==========================================
// 3. UPDATE APPLICATION STATUS + NOTIFICATION
// ==========================================

const updateApplicationStatus = async (req, res) => {
  let client;
  let transactionStarted = false;

  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    const { status, message } = req.body;

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status."
      });
    }

    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    const existingApplication = await client.query(
      `SELECT id, status
       FROM applications
       WHERE id = $1 AND user_id = $2
       FOR UPDATE`,
      [applicationId, userId]
    );

    if (existingApplication.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    const previousStatus = existingApplication.rows[0].status;

    const result = await client.query(
      `UPDATE applications
       SET status = $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [status, applicationId, userId]
    );

    await client.query(
      `INSERT INTO application_updates
       (application_id, status, message)
       VALUES ($1, $2, $3)`,
      [
        applicationId,
        status,
        message
          ? String(message).trim()
          : `Status changed to ${status}.`
      ]
    );

    if (previousStatus !== status) {
      await client.query(
        `INSERT INTO notifications
         (
           user_id,
           application_id,
           notification_type,
           title,
           message
         )
         VALUES ($1, $2, $3, $4, $5)`,
        [
          userId,
          applicationId,
          "status_update",
          "Application Status Updated",
          `Your application status changed from ${previousStatus} to ${status}.`
        ]
      );
    }

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully!",
      application: result.rows[0]
    });

  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }

    console.error("Update application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update application status."
    });

  } finally {
    if (client) client.release();
  }
};


// ==========================================
// 4. GET APPLICATION HISTORY
// ==========================================

const getApplicationHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const ownershipCheck = await pool.query(
      `SELECT id
       FROM applications
       WHERE id = $1 AND user_id = $2`,
      [applicationId, userId]
    );

    if (ownershipCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    const result = await pool.query(
      `SELECT id, application_id, status, message, created_at
       FROM application_updates
       WHERE application_id = $1
       ORDER BY created_at DESC`,
      [applicationId]
    );

    return res.status(200).json({
      success: true,
      history: result.rows
    });

  } catch (error) {
    console.error("Application history error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve applications history."
    });
  }
};


// ==========================================
// 5. GET DOCUMENT CHECKLIST AND PROGRESS
// ==========================================

const getApplicationDocuments = async (req, res) => {
  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const result = await pool.query(
      `SELECT
          ad.id,
          ad.document_name,
          ad.is_completed,
          ad.updated_at
       FROM application_documents ad
       JOIN applications a ON a.id = ad.application_id
       WHERE a.id = $1 AND a.user_id = $2
       ORDER BY ad.id`,
      [applicationId, userId]
    );

    const total = result.rows.length;

    const completed = result.rows.filter(
      (document) => document.is_completed
    ).length;

    return res.status(200).json({
      success: true,
      documents: result.rows,
      total_documents: total,
      completed_documents: completed,
      pending_documents: total - completed,
      progress_percentage: total > 0
        ? Math.round((completed / total) * 100)
        : 0
    });

  } catch (error) {
    console.error("Get application documents error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve document checklist."
    });
  }
};


// ==========================================
// 6. UPDATE DOCUMENT COMPLETION
// ==========================================

const updateApplicationDocument = async (req, res) => {
  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);
    const documentId = Number(req.params.documentId);

    const { is_completed } = req.body;

    if (
      !Number.isInteger(applicationId) ||
      applicationId <= 0 ||
      !Number.isInteger(documentId) ||
      documentId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid application or document ID."
      });
    }

    if (typeof is_completed !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "is_completed must be true or false."
      });
    }

    // Update document completion status.
    const result = await pool.query(
      `UPDATE application_documents ad
       SET is_completed = $1,
           updated_at = CURRENT_TIMESTAMP
       FROM applications a
       WHERE ad.id = $2
         AND ad.application_id = $3
         AND a.id = ad.application_id
         AND a.user_id = $4
       RETURNING ad.*`,
      [is_completed, documentId, applicationId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application document not found."
      });
    }

    // Generate a reminder when a document is marked incomplete.
    if (is_completed === false) {
      const pendingResult = await pool.query(
        `SELECT document_name
         FROM application_documents
         WHERE application_id = $1
           AND is_completed = FALSE
         ORDER BY document_name`,
        [applicationId]
      );

      const pendingDocuments = pendingResult.rows;

      if (pendingDocuments.length > 0) {
        const documentNames = pendingDocuments
          .map((doc) => doc.document_name)
          .join(", ");

        // Corrected query: notification_type is a fixed literal.
        // $3 is used only for title and $4 only for message.
        await pool.query(
          `INSERT INTO notifications
           (user_id, application_id, notification_type, title, message)
           SELECT $1, $2, 'missing_document', $3, $4
           WHERE NOT EXISTS (
             SELECT 1
             FROM notifications
             WHERE user_id = $1
               AND application_id = $2
               AND notification_type = 'missing_document'
               AND is_read = FALSE
           )`,
          [
            userId,
            applicationId,
            "Missing Document Reminder",
            `You still have ${pendingDocuments.length} pending document(s): ${documentNames}. Please complete your document checklist.`
          ]
        );
      }
    }

    return res.status(200).json({
      success: true,
      message: "Document progress saved successfully!",
      document: result.rows[0]
    });

  } catch (error) {
    console.error("Update document error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update document progress."
    });
  }
};


// ==========================================
// 7. GET GOVERNMENT VERIFICATION HISTORY
// ==========================================

const getApplicationVerificationHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    const result = await pool.query(
      `SELECT
         vh.id,
         vh.application_id,
         vh.checked_status,
         vh.verification_method,
         vh.verification_source,
         vh.verification_result,
         vh.checked_at,
         vh.notes
       FROM application_verification_history vh
       JOIN applications a ON a.id = vh.application_id
       WHERE vh.application_id = $1
         AND a.user_id = $2
       ORDER BY vh.checked_at DESC`,
      [applicationId, userId]
    );

    return res.status(200).json({
      success: true,
      history: result.rows
    });

  } catch (error) {
    console.error("Verification history error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve verification history."
    });
  }
};


// ==========================================
// 8. ADD MANUAL VERIFICATION RECORD
// ==========================================

const addApplicationVerificationRecord = async (req, res) => {
  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    const checkedStatus =
      typeof req.body.checked_status === "string"
        ? req.body.checked_status.trim()
        : "";

    const notes =
      typeof req.body.notes === "string"
        ? req.body.notes.trim()
        : null;

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    if (!checkedStatus || checkedStatus.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Enter a status between 1 and 50 characters."
      });
    }

    if (notes && notes.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Notes cannot exceed 1000 characters."
      });
    }

    const application = await pool.query(
      `SELECT s.source_url
       FROM applications a
       JOIN schemes s ON s.id = a.scheme_id
       WHERE a.id = $1 AND a.user_id = $2`,
      [applicationId, userId]
    );

    if (application.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    const sourceUrl = application.rows[0].source_url || null;

    const result = await pool.query(
      `INSERT INTO application_verification_history (
         application_id,
         checked_status,
         verification_method,
         verification_source,
         verification_result,
         notes
       )
       VALUES ($1, $2, 'manual', $3, 'manually_recorded', $4)
       RETURNING *`,
      [applicationId, checkedStatus, sourceUrl, notes]
    );

    return res.status(201).json({
      success: true,
      message: "Government portal status recorded successfully.",
      record: result.rows[0]
    });

  } catch (error) {
    console.error("Add verification record error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save verification record."
    });
  }
};
// ==========================================
// DELETE APPLICATION
// ==========================================

const deleteApplication = async (req, res) => {
  let client;
  let transactionStarted = false;

  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    if (
      !Number.isInteger(applicationId) ||
      applicationId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    // Confirm that this application belongs to the logged-in user.
    const applicationResult = await client.query(
      `SELECT id
       FROM applications
       WHERE id = $1 AND user_id = $2
       FOR UPDATE`,
      [applicationId, userId]
    );

    if (applicationResult.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Application not found or access denied."
      });
    }

    // Delete document checklist records first.
    await client.query(
      `DELETE FROM application_documents
       WHERE application_id = $1`,
      [applicationId]
    );

    // Delete the application.
    // Related records with ON DELETE CASCADE are removed automatically.
    await client.query(
      `DELETE FROM applications
       WHERE id = $1 AND user_id = $2`,
      [applicationId, userId]
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully."
    });

  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }

    console.error("Delete application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete application."
    });

  } finally {
    if (client) {
      client.release();
    }
  }
};


// ==========================================
// EXPORT ALL FUNCTIONS
// ==========================================
module.exports = {
  getApplications,
  createApplication,
  updateApplicationStatus,
  getApplicationHistory,
  getApplicationDocuments,
  updateApplicationDocument,
  getApplicationVerificationHistory,
  addApplicationVerificationRecord,
  deleteApplication,
  parseDocuments
};
