const pool = require("../config/db");

// ==========================================
// UPDATE APPLICATION DEADLINE
// ==========================================

const updateApplicationDeadline = async (req, res) => {
  try {
    const userId = req.user.id;
    const applicationId = Number(req.params.id);

    const { application_deadline } = req.body;

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID."
      });
    }

    // Allow users to clear an existing deadline.
    if (
      application_deadline !== null &&
      application_deadline !== "" &&
      application_deadline !== undefined
    ) {
      if (
        typeof application_deadline !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(application_deadline)
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid date in YYYY-MM-DD format."
        });
      }

      const date = new Date(`${application_deadline}T00:00:00Z`);

      if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== application_deadline
      ) {
        return res.status(400).json({
          success: false,
          message: "The deadline date is invalid."
        });
      }
    }

    const result = await pool.query(
      `UPDATE applications
       SET application_deadline = $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
         AND user_id = $3
       RETURNING
         id,
         TO_CHAR(application_deadline, 'YYYY-MM-DD')
         AS application_deadline`,
      [
        application_deadline || null,
        applicationId,
        userId
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deadline updated successfully.",
      application: result.rows[0]
    });

  } catch (error) {
    console.error("Update application deadline error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update application deadline."
    });
  }
};

module.exports = {
  updateApplicationDeadline
};