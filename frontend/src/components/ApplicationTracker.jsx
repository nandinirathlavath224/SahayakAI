import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import html2pdf from "html2pdf.js";
import "./ApplicationTracker.css";

const API_URL = "http://localhost:5000/api";

function ApplicationTracker({ onBackHome }) {
  const [schemes, setSchemes] = useState([]);
  const [applications, setApplications] = useState([]);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Application history states
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [history, setHistory] = useState([]);

  // Document states
  const [updatingDocument, setUpdatingDocument] = useState(null);
  // Application deadline states
const [deadlineInputs, setDeadlineInputs] = useState({});
const [savingDeadline, setSavingDeadline] = useState(null);

  // Government verification history states
  const [selectedVerificationHistory, setSelectedVerificationHistory] =
    useState(null);

  const [verificationHistory, setVerificationHistory] = useState([]);

  const [verificationForms, setVerificationForms] = useState({});
  const [savingVerification, setSavingVerification] = useState(null);

  const [formData, setFormData] = useState({
    scheme_id: "",
    application_reference: "",
    notes: ""
  });

  const token = localStorage.getItem("sahayakToken");

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  // ==========================================
  // LOAD APPLICATIONS AND DOCUMENT PROGRESS
  // ==========================================

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        throw new Error("Please login to use the Application Tracker.");
      }

      const [schemeResponse, applicationResponse] = await Promise.all([
        fetch(`${API_URL}/schemes`),
        fetch(`${API_URL}/applications`, {
          headers: authHeaders
        })
      ]);

      const schemeData = await schemeResponse.json();
      const applicationData = await applicationResponse.json();

      if (!schemeResponse.ok || !schemeData.success) {
        throw new Error("Unable to load government schemes.");
      }

      if (!applicationResponse.ok || !applicationData.success) {
        throw new Error(
          applicationData.message || "Unable to load applications."
        );
      }

      setSchemes(schemeData.schemes || []);

      // Load document checklist for every application.
      const applicationsWithDocuments = await Promise.all(
        (applicationData.applications || []).map(async (application) => {
          try {
            const documentResponse = await fetch(
              `${API_URL}/applications/${application.id}/documents`,
              {
                headers: authHeaders
              }
            );

            const documentData = await documentResponse.json();

            if (!documentResponse.ok || !documentData.success) {
              throw new Error("Unable to load document progress.");
            }

            return {
              ...application,
              documents: documentData.documents || [],
              total_documents: documentData.total_documents || 0,
              completed_documents: documentData.completed_documents || 0,
              pending_documents: documentData.pending_documents || 0,
              progress_percentage: documentData.progress_percentage || 0
            };
          } catch (err) {
            console.error(
              `Document loading error for application ${application.id}:`,
              err
            );

            return {
              ...application,
              documents: [],
              total_documents: 0,
              completed_documents: 0,
              pending_documents: 0,
              progress_percentage: 0,
              documentError: true
            };
          }
        })
      );

      setApplications(applicationsWithDocuments);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ==========================================
  // FORM INPUT
  // ==========================================

  const handleInputChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  // ==========================================
  // ADD NEW APPLICATION
  // ==========================================

  const handleAddApplication = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to add application.");
      }

      setMessage("Application and document checklist created successfully!");

      setFormData({
        scheme_id: "",
        application_reference: "",
        notes: ""
      });

      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };
  // ==========================================
// DELETE APPLICATION
// ==========================================

const handleDeleteApplication = async (application) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete your application for "${application.scheme_name}"?\n\nThis will permanently delete its tracking history, document checklist, and related notifications.`
  );

  if (!confirmed) {
    return;
  }

  try {
    setError("");
    setMessage("");

    const response = await fetch(
      `${API_URL}/applications/${application.id}`,
      {
        method: "DELETE",
        headers: authHeaders
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to delete application."
      );
    }

    // Remove the deleted application from the screen.
    setApplications((previous) =>
      previous.filter(
        (item) => item.id !== application.id
      )
    );

    // Clear its open history panels if necessary.
    if (selectedHistory === application.id) {
      setSelectedHistory(null);
      setHistory([]);
    }

    if (selectedVerificationHistory === application.id) {
      setSelectedVerificationHistory(null);
      setVerificationHistory([]);
    }

    setMessage("Application deleted successfully!");

  } catch (error) {
    setError(error.message);
  }
};

  // ==========================================
  // UPDATE APPLICATION STATUS
  // ==========================================

  const handleStatusUpdate = async (applicationId, status) => {
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: authHeaders,
          body: JSON.stringify({
            status,
            message: `Status manually updated to ${status.replace("_", " ")}.`
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update status.");
      }

      setMessage("Application status updated successfully!");

      await loadData();

      if (selectedHistory === applicationId) {
        await handleViewHistory(applicationId);
      }
    } catch (err) {
      setError(err.message);
    }
  };
  // ==========================================
// UPDATE APPLICATION DEADLINE
// ==========================================

const handleDeadlineUpdate = async (applicationId, deadlineOverride) => {
  const deadline =
  deadlineOverride !== undefined
    ? deadlineOverride
    : deadlineInputs[applicationId] || "";

  setMessage("");
  setError("");
  setSavingDeadline(applicationId);

  try {
    const response = await fetch(
      `${API_URL}/applications/${applicationId}/deadline`,
      {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({
          application_deadline: deadline || null
        })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to save deadline.");
    }

    setApplications((previousApplications) =>
      previousApplications.map((application) =>
        application.id === applicationId
          ? {
              ...application,
              application_deadline: data.application.application_deadline
            }
          : application
      )
    );

    setMessage("Application deadline saved successfully!");

  } catch (err) {
    setError(err.message);
  } finally {
    setSavingDeadline(null);
  }
};

  // ==========================================
  // UPDATE DOCUMENT CHECKLIST
  // ==========================================

  const handleDocumentToggle = async (
    applicationId,
    documentId,
    isCompleted
  ) => {
    setMessage("");
    setError("");

    setUpdatingDocument(documentId);

    try {
      const response = await fetch(
        `${API_URL}/applications/${applicationId}/documents/${documentId}`,
        {
          method: "PATCH",
          headers: authHeaders,
          body: JSON.stringify({
            is_completed: isCompleted
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update document.");
      }

      // Refresh progress from PostgreSQL.
      const documentResponse = await fetch(
        `${API_URL}/applications/${applicationId}/documents`,
        {
          headers: authHeaders
        }
      );

      const documentData = await documentResponse.json();

      if (!documentResponse.ok || !documentData.success) {
        throw new Error("Unable to refresh document progress.");
      }

      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application.id === applicationId
            ? {
                ...application,
                documents: documentData.documents || [],
                total_documents: documentData.total_documents,
                completed_documents: documentData.completed_documents,
                pending_documents: documentData.pending_documents,
                progress_percentage: documentData.progress_percentage
              }
            : application
        )
      );

      setMessage("Document progress saved successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingDocument(null);
    }
  };

  // ==========================================
  // APPLICATION HISTORY
  // ==========================================

  const handleViewHistory = async (applicationId) => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/applications/${applicationId}/history`,
        {
          headers: authHeaders
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load application history."
        );
      }

      setHistory(data.history || []);
      setSelectedHistory(applicationId);
    } catch (err) {
      setError(err.message);
    }
  };

  // ==========================================
  // GOVERNMENT VERIFICATION FORM INPUT
  // ==========================================

  const handleVerificationInput = (applicationId, field, value) => {
    setVerificationForms((previous) => ({
      ...previous,
      [applicationId]: {
        ...(previous[applicationId] || {
          checked_status: "",
          notes: ""
        }),
        [field]: value
      }
    }));
  };

  // ==========================================
  // LOAD GOVERNMENT VERIFICATION HISTORY
  // ==========================================

  const handleViewVerificationHistory = async (applicationId) => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/applications/${applicationId}/verification-history`,
        {
          headers: authHeaders
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load verification history."
        );
      }

      setVerificationHistory(data.history || []);
      setSelectedVerificationHistory(applicationId);
    } catch (err) {
      setError(err.message);
    }
  };

  // ==========================================
  // SAVE GOVERNMENT VERIFICATION RECORD
  // ==========================================

  const handleSaveVerification = async (applicationId) => {
    const form = verificationForms[applicationId] || {};

    if (!form.checked_status?.trim()) {
      setError("Please enter the status found on the government portal.");
      return;
    }

    try {
      setError("");
      setMessage("");
      setSavingVerification(applicationId);

      const response = await fetch(
        `${API_URL}/applications/${applicationId}/verification-history`,
        {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify({
            checked_status: form.checked_status.trim(),
            notes: form.notes || ""
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to save verification record."
        );
      }

      setMessage("Government portal check recorded successfully!");

      setVerificationForms((previous) => ({
        ...previous,
        [applicationId]: {
          checked_status: "",
          notes: ""
        }
      }));

      await handleViewVerificationHistory(applicationId);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingVerification(null);
    }
  };

  // ==========================================
  // FILTER APPLICATIONS
  // ==========================================

  const filteredApplications = applications.filter((application) => {
    const trackingId = `SAHAYAK-${new Date(
      application.created_at
    ).getFullYear()}-${String(application.id).padStart(5, "0")}`;

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      (application.scheme_name || "").toLowerCase().includes(search) ||
      trackingId.toLowerCase().includes(search) ||
      (application.application_reference || "")
        .toLowerCase()
        .includes(search);

    const matchesStatus =
      statusFilter === "all" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });
  // APPLICATION STATUS COUNTS

const applicationStatusCounts = {
  draft: applications.filter((app) => app.status === "draft").length,
  submitted: applications.filter((app) => app.status === "submitted").length,
  under_review: applications.filter((app) => app.status === "under_review").length,
  approved: applications.filter((app) => app.status === "approved").length,
  rejected: applications.filter((app) => app.status === "rejected").length
};

const totalStatusCount = applications.length;

const draftEnd = totalStatusCount
  ? (applicationStatusCounts.draft / totalStatusCount) * 100
  : 0;

const submittedEnd = totalStatusCount
  ? draftEnd + (applicationStatusCounts.submitted / totalStatusCount) * 100
  : 0;

const reviewEnd = totalStatusCount
  ? submittedEnd + (applicationStatusCounts.under_review / totalStatusCount) * 100
  : 0;

const approvedEnd = totalStatusCount
  ? reviewEnd + (applicationStatusCounts.approved / totalStatusCount) * 100
  : 0;
  // ==========================================
// EXPORT APPLICATIONS TO EXCEL
// ==========================================

const handleExportExcel = () => {
  if (filteredApplications.length === 0) {
    setError("No applications available to export.");
    return;
  }

  const exportData = filteredApplications.map((application) => ({
    "Tracking ID": `SAHAYAK-${new Date(application.created_at).getFullYear()}-${String(application.id).padStart(5, "0")}`,
    "Scheme Name": application.scheme_name,
    "Government Reference": application.application_reference || "Not provided",
    "Application Date": new Date(application.created_at).toLocaleDateString("en-IN"),
    "Deadline": application.application_deadline
      ? String(application.application_deadline).slice(0, 10)
      : "Not set",
    "Status": application.status,
    "Notes": application.notes || "",
    "Documents Completed": application.completed_documents || 0,
    "Total Documents": application.total_documents || 0,
    "Document Progress": `${application.progress_percentage || 0}%`
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "My Applications"
  );

  XLSX.writeFile(workbook, "SahayakAI_Applications.xlsx");

  setMessage("Excel report downloaded successfully!");
};


// ==========================================
// EXPORT APPLICATIONS TO PDF
// ==========================================

const handleExportPDF = async () => {
  if (filteredApplications.length === 0) {
    setError("No applications available to export.");
    return;
  }

  setError("");
  setMessage("");

  const report = document.createElement("div");

  report.style.padding = "25px";
  report.style.background = "#ffffff";
  report.style.color = "#222222";
  report.style.fontFamily = "Arial, sans-serif";

  const title = document.createElement("h1");
  title.textContent = "SahayakAI - Application Report";
  title.style.textAlign = "center";

  const subtitle = document.createElement("p");
  subtitle.textContent = `Generated on: ${new Date().toLocaleDateString("en-IN")}`;

  const table = document.createElement("table");

  table.style.width = "100%";
  table.style.borderCollapse = "collapse";
  table.style.fontSize = "10px";

  const headers = [
    "Tracking ID",
    "Scheme Name",
    "Reference",
    "Status",
    "Deadline"
  ];

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  headers.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = header;
    th.style.border = "1px solid #cccccc";
    th.style.padding = "8px";
    th.style.background = "#e8eef8";
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  filteredApplications.forEach((application) => {
    const row = document.createElement("tr");

    const values = [
      `SAHAYAK-${new Date(application.created_at).getFullYear()}-${String(application.id).padStart(5, "0")}`,
      application.scheme_name || "",
      application.application_reference || "Not provided",
      formatStatus(application.status),
      application.application_deadline
        ? String(application.application_deadline).slice(0, 10)
        : "Not set"
    ];

    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      cell.style.border = "1px solid #cccccc";
      cell.style.padding = "8px";
      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });

  table.appendChild(tbody);

  report.appendChild(title);
  report.appendChild(subtitle);
  report.appendChild(table);

  document.body.appendChild(report);

  try {
    await html2pdf()
      .set({
        margin: 10,
        filename: "SahayakAI_Applications.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "landscape", unit: "mm", format: "a4" }
      })
      .from(report)
      .save();

    setMessage("PDF report downloaded successfully!");
  } catch (err) {
    setError("Unable to generate PDF report.");
    console.error("PDF export error:", err);
  } finally {
    report.remove();
  }
};

  // ==========================================
  // FORMAT STATUS
  // ==========================================

  const formatStatus = (status) => {
    return status
      .replace("_", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="tracker-loading">
        Loading Application Tracker...
      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="application-tracker">

      <header className="tracker-header">

        <button className="tracker-back-btn" onClick={onBackHome}>
          ← Back to Home
        </button>

        <h1>📋 Application Tracker</h1>

        <p>
          Track your government scheme applications and document preparation.
        </p>

      </header>

      {message && (
        <div className="tracker-success">
          {message}
        </div>
      )}

      {error && (
        <div className="tracker-error">
          {error}
        </div>
      )}

      {/* ================================== */}
      {/* ADD NEW APPLICATION */}
      {/* ================================== */}

      <section className="tracker-form-section">

        <h2>➕ Add New Application</h2>

        <form onSubmit={handleAddApplication} className="tracker-form">

          <label>Select Government Scheme</label>

          <select
            name="scheme_id"
            value={formData.scheme_id}
            onChange={handleInputChange}
            required
          >
            <option value="">Choose a scheme</option>

            {schemes.map((scheme) => (
              <option key={scheme.id} value={scheme.id}>
                {scheme.name}
              </option>
            ))}

          </select>

          <label>Government Application Number (Optional)</label>

          <input
            type="text"
            name="application_reference"
            placeholder="Enter government reference number after submission"
            value={formData.application_reference}
            onChange={handleInputChange}
          />

          <label>Additional Notes</label>

          <textarea
            name="notes"
            placeholder="Enter application details (optional)"
            value={formData.notes}
            onChange={handleInputChange}
            rows="3"
          />

          <button type="submit" className="tracker-submit-btn">
            Add Application
          </button>

        </form>

      </section>

      {/* ================================== */}
{/* APPLICATION SUMMARY */}
{/* ================================== */}

<section className="tracker-summary">

  <div className="tracker-summary-card total-card">
    <h3>{applications.length}</h3>
    <p>Total Applications</p>
  </div>

  <div className="tracker-summary-card pending-card">
    <h3>
      {applications.filter(
        (app) => ["draft", "submitted"].includes(app.status)
      ).length}
    </h3>
    <p>Pending</p>
  </div>

  <div className="tracker-summary-card review-card">
    <h3>{applicationStatusCounts.under_review}</h3>
    <p>Under Review</p>
  </div>

  <div className="tracker-summary-card approved-card">
    <h3>{applicationStatusCounts.approved}</h3>
    <p>Approved</p>
  </div>

  <div className="tracker-summary-card rejected-card">
    <h3>{applicationStatusCounts.rejected}</h3>
    <p>Rejected</p>
  </div>

</section>
{/* ================================== */}
{/* APPLICATION STATUS DONUT CHART */}
{/* ================================== */}

<section className="tracker-chart-section">

  <h2>📊 Application Status Overview</h2>

  <div className="tracker-chart-content">

    <div
      className="tracker-donut-chart"
      style={{
        background:
          totalStatusCount === 0
            ? "#e2e8f0"
            : `conic-gradient(
                #94a3b8 0% ${draftEnd}%,
                #2563eb ${draftEnd}% ${submittedEnd}%,
                #f59e0b ${submittedEnd}% ${reviewEnd}%,
                #16a34a ${reviewEnd}% ${approvedEnd}%,
                #dc2626 ${approvedEnd}% 100%
              )`
      }}
    >
      <div className="tracker-chart-center">
        <strong>{totalStatusCount}</strong>
        <span>Applications</span>
      </div>
    </div>

    <div className="tracker-chart-legend">

      <p>
        <span className="legend-dot draft-dot"></span>
        Draft ({applicationStatusCounts.draft})
      </p>

      <p>
        <span className="legend-dot submitted-dot"></span>
        Submitted ({applicationStatusCounts.submitted})
      </p>

      <p>
        <span className="legend-dot review-dot"></span>
        Under Review ({applicationStatusCounts.under_review})
      </p>

      <p>
        <span className="legend-dot approved-dot"></span>
        Approved ({applicationStatusCounts.approved})
      </p>

      <p>
        <span className="legend-dot rejected-dot"></span>
        Rejected ({applicationStatusCounts.rejected})
      </p>

    </div>

  </div>

</section>
      {/* ================================== */}
      {/* APPLICATION LIST */}
      {/* ================================== */}

      <section className="tracker-applications-section">

        <h2>My Applications</h2>
        <div className="tracker-export-actions">

  <button
    type="button"
    className="tracker-export-excel"
    onClick={handleExportExcel}
  >
    📊 Export to Excel
  </button>

  <button
    type="button"
    className="tracker-export-pdf"
    onClick={handleExportPDF}
  >
    📄 Export to PDF
  </button>

</div>

        {/* SEARCH AND STATUS FILTER */}

        <div className="tracker-filters">

          <input
            type="text"
            placeholder="🔍 Search by scheme name or tracking ID..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All Applications</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

        </div>

        {/* APPLICATION DISPLAY */}

        {applications.length === 0 ? (

          <div className="tracker-empty">
            <h3>No applications added yet.</h3>
            <p>Add your first government scheme application above.</p>
          </div>

        ) : filteredApplications.length === 0 ? (

          <div className="tracker-empty">
            <h3>No matching applications found.</h3>
            <p>Try another search term or select a different status.</p>
          </div>

        ) : (

          <div className="tracker-cards">

            {filteredApplications.map((application) => (

              <div className="tracker-card" key={application.id}>

                <h3>{application.scheme_name}</h3>

                <p>
                  <strong>Sahayak Tracking ID:</strong>{" "}
                  {`SAHAYAK-${new Date(application.created_at).getFullYear()}-${String(application.id).padStart(5, "0")}`}
                </p>

                <p>
                  <strong>Government Application Number:</strong>{" "}
                  {application.application_reference || "Not provided yet"}
                </p>

                <p>
                  <strong>Tracking record created:</strong>{" "}
                  {new Date(application.created_at).toLocaleDateString("en-IN")}
                </p>

                <p>
                  <strong>Notes:</strong>{" "}
                  {application.notes || "No notes"}
                </p>
                {/* APPLICATION DEADLINE */}

<div className="application-deadline-section">

  <h4>📅 Application Deadline Reminder</h4>

  <p>
    Enter the deadline from the official government scheme portal.
  </p>

  <input
    type="date"
    value={
      deadlineInputs[application.id] ??
      (application.application_deadline
        ? String(application.application_deadline).slice(0, 10)
        : "")
    }
    onChange={(event) =>
      setDeadlineInputs((previous) => ({
        ...previous,
        [application.id]: event.target.value
      }))
    }
  />

  <button
    type="button"
    disabled={savingDeadline === application.id}
    onClick={() => handleDeadlineUpdate(application.id)}
  >
    {savingDeadline === application.id
      ? "Saving..."
      : "Save Deadline"}
  </button>

  {application.application_deadline && (
    <button
      type="button"
      disabled={savingDeadline === application.id}
      onClick={() => {
  setDeadlineInputs((previous) => ({
    ...previous,
    [application.id]: ""
  }));

  handleDeadlineUpdate(application.id, null);
}}
    >
      Clear Deadline
    </button>
  )}

  {application.application_deadline && (
    <p>
      <strong>Saved Deadline:</strong>{" "}
      {String(application.application_deadline).slice(0, 10)}
    </p>
  )}

  <small>
    Reminders are generated 7 days and 1 day before the
    saved deadline. Dates are user-entered and are not
    independently verified by Sahayak AI.
  </small>

</div>

                {/* APPLICATION STATUS */}

                <div className="tracker-status-row">

                  <strong>Recorded Status:</strong>

                  <span className={`status-badge ${application.status}`}>
                    {formatStatus(application.status)}
                  </span>

                </div>

                <label>Update Recorded Status</label>

                <select
                  value={application.status}
                  onChange={(event) =>
                    handleStatusUpdate(
                      application.id,
                      event.target.value
                    )
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under Review</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>

                <small>
                  Status is recorded by you. It is not automatically verified
                  with the government department.
                </small>

                {/* ================================== */}
                {/* GOVERNMENT STATUS VERIFICATION */}
                {/* ================================== */}

                <div className="government-verification-section">

                  <h4>Government Status Verification</h4>

                  <div className="verification-status">
                    <strong>Verification Status:</strong>
                    <span>Not yet government verified</span>
                  </div>

                  <p>
                    <strong>Status Source:</strong> User recorded
                  </p>

                  <p>
                    <strong>Verification Method:</strong> Manual
                  </p>

                  <p>
                    <strong>Last Verified:</strong> Not available
                  </p>

                  {application.source_url &&
                  application.source_url.startsWith("https://") ? (

                    <a
                      href={application.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="government-portal-button"
                    >
                      Check Official Government Portal ↗
                    </a>

                  ) : (

                    <p>Official portal link is not available for this scheme.</p>

                  )}

                  <small>
                    Opening the government portal does not automatically verify
                    your application. Please check your application status on
                    the official portal.
                  </small>

                </div>

                {/* ================================== */}
                {/* RECORD GOVERNMENT PORTAL CHECK */}
                {/* ================================== */}

                <div className="verification-record-section">

                  <h4>Record Government Portal Check</h4>

                  <p>
                    After checking your application on the official government
                    portal, record the status displayed there.
                  </p>

                  <label>Application Status Found on Portal</label>

                  <input
                    type="text"
                    placeholder="Example: Under Process, Approved, Pending"
                    value={
                      verificationForms[application.id]?.checked_status || ""
                    }
                    onChange={(event) =>
                      handleVerificationInput(
                        application.id,
                        "checked_status",
                        event.target.value
                      )
                    }
                    maxLength={50}
                  />

                  <label>Additional Notes (Optional)</label>

                  <textarea
                    placeholder="Enter any additional information from the portal..."
                    rows="3"
                    maxLength={1000}
                    value={
                      verificationForms[application.id]?.notes || ""
                    }
                    onChange={(event) =>
                      handleVerificationInput(
                        application.id,
                        "notes",
                        event.target.value
                      )
                    }
                  />

                  <button
                    type="button"
                    className="save-verification-btn"
                    disabled={savingVerification === application.id}
                    onClick={() => handleSaveVerification(application.id)}
                  >
                    {savingVerification === application.id
                      ? "Saving..."
                      : "Save Portal Check"}
                  </button>

                  <button
                    type="button"
                    className="view-verification-history-btn"
                    onClick={() =>
                      handleViewVerificationHistory(application.id)
                    }
                  >
                    View Government Verification History
                  </button>

                </div>

                {/* ================================== */}
                {/* GOVERNMENT VERIFICATION TIMELINE */}
                {/* ================================== */}

                {selectedVerificationHistory === application.id && (

                  <div className="verification-history-section">

                    <div className="verification-timeline-heading">

                      <div>
                        <h4>Government Verification Timeline</h4>
                        <p>
                          History of your government portal status checks.
                        </p>
                      </div>

                      <span className="verification-count">
                        {verificationHistory.length} Records
                      </span>

                    </div>

                    {verificationHistory.length === 0 ? (

                      <div className="verification-empty">
                        <p>No government portal checks recorded yet.</p>
                        <small>
                          Your portal verification records will appear here.
                        </small>
                      </div>

                    ) : (

                      <div className="verification-timeline">

                        {verificationHistory.map((item) => (

                          <div
                            className="verification-timeline-item"
                            key={item.id}
                          >

                            <div className="verification-timeline-dot"></div>

                            <div className="verification-timeline-card">

                              <div className="verification-history-header">

                                <div>
                                  <small>STATUS FOUND ON PORTAL</small>

                                  <h5>
                                    {item.checked_status ||
                                      "Status not provided"}
                                  </h5>
                                </div>

                                <span className="manual-verification-badge">
                                  Manually Recorded
                                </span>

                              </div>

                              <div className="verification-detail-grid">

                                <div>
                                  <small>Verification Method</small>
                                  <strong>
                                    {item.verification_method === "official_api"
                                      ? "Official API"
                                      : "Manual"}
                                  </strong>
                                </div>

                                <div>
                                  <small>Record Result</small>
                                  <strong>
                                    {item.verification_result ===
                                    "officially_verified"
                                      ? "Officially Verified"
                                      : "Manually Recorded"}
                                  </strong>
                                </div>

                                <div>
                                  <small>Date & Time</small>
                                  <strong>
                                    {new Date(item.checked_at).toLocaleString(
                                      "en-IN"
                                    )}
                                  </strong>
                                </div>

                              </div>

                              {item.notes && (

                                <div className="verification-notes">
                                  <small>Additional Notes</small>
                                  <p>{item.notes}</p>
                                </div>

                              )}

                              {item.verification_source && (

                                <a
                                  href={item.verification_source}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="verification-source-link"
                                >
                                  Visit Government Portal ↗
                                </a>

                              )}

                            </div>

                          </div>

                        ))}

                      </div>

                    )}

                    <div className="verification-history-disclaimer">
                      These records are manually entered by the user.
                      They do not independently confirm government approval.
                    </div>

                  </div>

                )}

                {/* ================================== */}
                {/* DOCUMENT PROGRESS */}
                {/* ================================== */}

                <div className="document-progress-section">

                  <h4>📄 Document Preparation Progress</h4>

                  {application.documentError ? (

                    <p>
                      Unable to load document checklist. Please refresh the page.
                    </p>

                  ) : application.total_documents === 0 ? (

                    <div className="document-checklist">

                      <h5>Document Information</h5>

                      {application.scheme_name === "Aarogya Lakshmi" ? (

                        <p>
                          No universal beneficiary document-upload checklist
                          is prescribed for this scheme. Please contact your
                          local Anganwadi Worker for beneficiary-specific
                          requirements.
                        </p>

                      ) : application.scheme_name === "PM POSHAN" ? (

                        <p>
                          No separate individual beneficiary document checklist
                          is prescribed. Relevant records are maintained by the
                          eligible school.
                        </p>

                      ) : application.scheme_name ===
                        "Pradhan Mantri Gram Sadak Yojana" ? (

                        <p>
                          This is a rural infrastructure programme. Individual
                          beneficiaries do not have a personal application
                          document checklist.
                        </p>

                      ) : (

                        <p>
                          An individual document checklist is not currently
                          available for this scheme. Please check with the
                          relevant government department for requirements.
                        </p>

                      )}

                    </div>

                  ) : (

                    <>

                      <div className="document-progress-info">

                        <strong>
                          {application.progress_percentage}% Completed
                        </strong>

                        <span>
                          {application.completed_documents} of{" "}
                          {application.total_documents} documents ready
                        </span>

                      </div>

                      <div
                        className="document-progress-bar"
                        role="progressbar"
                        aria-valuenow={application.progress_percentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >

                        <div
                          className="document-progress-fill"
                          style={{
                            width: `${application.progress_percentage}%`
                          }}
                        />

                      </div>

                      <div className="document-progress-counts">

                        <span>
                          ✅ Ready: {application.completed_documents}
                        </span>

                        <span>
                          ⏳ Pending: {application.pending_documents}
                        </span>

                      </div>

                      <div className="document-checklist">

                        <h5>Required Documents</h5>

                        {application.documents.map((document) => (

                          <label
                            className={`document-checklist-item ${
                              document.is_completed ? "completed" : ""
                            }`}
                            key={document.id}
                          >

                            <input
                              type="checkbox"
                              checked={document.is_completed}
                              disabled={updatingDocument === document.id}
                              onChange={(event) =>
                                handleDocumentToggle(
                                  application.id,
                                  document.id,
                                  event.target.checked
                                )
                              }
                            />

                            <span>{document.document_name}</span>

                            {updatingDocument === document.id && (
                              <small>Saving...</small>
                            )}

                          </label>

                        ))}

                      </div>

                      {application.progress_percentage === 100 && (
                        <div className="document-completion-message">
                          🎉 All listed documents are marked as ready!
                        </div>
                      )}

                    </>

                  )}

                  <small>
                    Progress is based on documents you mark as collected.
                    It does not represent government document verification
                    or application approval.
                  </small>

                </div>

                {/* ================================== */}
                {/* APPLICATION HISTORY */}
                {/* ================================== */}

                <button
                  className="tracker-history-btn"
                  onClick={() => handleViewHistory(application.id)}
                >
                  View Application History
                </button>
                <button
  type="button"
  className="delete-application-btn"
  onClick={() => handleDeleteApplication(application)}
>
  🗑️ Delete Application
</button>

                {selectedHistory === application.id && (

                  <div className="tracker-timeline">

                    <h4>Application History</h4>

                    {history.length === 0 ? (

                      <p>No history available.</p>

                    ) : (

                      history.map((item) => (

                        <div className="timeline-item" key={item.id}>

                          <span className="timeline-dot"></span>

                          <div>

                            <strong>{formatStatus(item.status)}</strong>

                            <p>{item.message}</p>

                            <small>
                              {new Date(item.created_at).toLocaleString("en-IN")}
                            </small>

                          </div>

                        </div>

                      ))

                    )}

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default ApplicationTracker;