import React, { useEffect, useMemo, useState } from "react";
import API_URL from "../config";
import "./LeadershipSchemes.css";

const GOVERNMENTS = [
  {
    key: "revanth_reddy",
    name: "Revanth Reddy Government",
    subtitle: "Telangana • December 2023 – Present",
    description:
      "Schemes and initiatives introduced under the current Telangana government.",
    icon: "🏛️",
  },
  {
    key: "kcr",
    name: "KCR Government",
    subtitle: "Telangana • June 2014 – December 2023",
    description:
      "Welfare programmes and initiatives introduced during the previous Telangana government.",
    icon: "🌾",
  },
  {
    key: "narendra_modi",
    name: "Narendra Modi Government",
    subtitle: "Central Government • Since 2014",
    description:
      "Major welfare and development schemes introduced by the Union Government.",
    icon: "🇮🇳",
  },
];

const STATUS_LABELS = {
  proposed: "Proposed",
  announced: "Announced",
  approved: "Approved",
  launched: "Launched",
  implemented: "Implemented",
  active: "Active",
  paused: "Paused",
  closed: "Closed",
  restructured: "Restructured",
  discontinued: "Discontinued",
  unknown: "Status not confirmed",
};

const APPLICATION_LABELS = {
  open: "Applications Open",
  closed: "Applications Closed",
  not_applicable: "Not Applicable",
  unknown: "Application status unconfirmed",
};

// Format dates according to Indian Standard Time.
function formatDate(date) {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function StatusBadge({ status, type = "current" }) {
  const label =
    type === "application"
      ? APPLICATION_LABELS[status] || "Unknown"
      : STATUS_LABELS[status] || "Unknown";

  return (
    <span className={`leadership-badge ${type} ${status || "unknown"}`}>
      {label}
    </span>
  );
}

function LeadershipSchemes({ onBack }) {
  const [selectedGovernment, setSelectedGovernment] =
    useState("revanth_reddy");

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Fetch schemes whenever the selected government changes.
  useEffect(() => {
    const controller = new AbortController();

    async function fetchSchemes() {
      try {
        setLoading(true);
        setError("");
        setSelectedScheme(null);

        const response = await fetch(
          `${API_URL}/leadership-schemes?government=${selectedGovernment}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load government schemes.");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(
            "The server could not return scheme information."
          );
        }

        setSchemes(data.schemes || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchSchemes();

    return () => controller.abort();
  }, [selectedGovernment, retryCount]);

  // Search and filter schemes.
  const filteredSchemes = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return schemes;

    return schemes.filter((scheme) =>
      [
        scheme.scheme_name,
        scheme.scheme_type,
        scheme.description,
        scheme.benefits,
        scheme.eligibility,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [schemes, search]);

  const activeGovernment = GOVERNMENTS.find(
    (government) => government.key === selectedGovernment
  );

  return (
    <div className="leadership-page">
      {/* Header */}
      <header className="leadership-header">
        <div className="leadership-header-top">
          <button className="leadership-back-btn" onClick={onBack}>
            ← Back to Home
          </button>

          <span className="leadership-header-label">
            SAHAYAKAI • GOVERNMENT SCHEME DIRECTORY
          </span>
        </div>

        <div className="leadership-hero">
          <div>
            <span className="leadership-eyebrow">
              KNOW YOUR GOVERNMENT BENEFITS
            </span>

            <h1>Leadership & Government Schemes</h1>

            <p>
              Explore welfare schemes, government initiatives, eligibility
              details and application information across different
              administrations.
            </p>
          </div>

          <div className="leadership-hero-icon">🏛️</div>
        </div>
      </header>

      <main className="leadership-content">
        {/* Government Selection */}
        <section className="leadership-government-section">
          <div className="leadership-section-heading">
            <div>
              <span className="leadership-section-kicker">
                EXPLORE BY ADMINISTRATION
              </span>

              <h2>Select a Government</h2>
            </div>

            <span className="leadership-total-count">
              {schemes.length} schemes loaded
            </span>
          </div>

          <div className="leadership-government-grid">
            {GOVERNMENTS.map((government) => (
              <button
                key={government.key}
                className={`leadership-government-card ${
                  selectedGovernment === government.key ? "selected" : ""
                }`}
                onClick={() => {
                  setSelectedGovernment(government.key);
                  setSearch("");
                }}
              >
                <span className="leadership-government-icon">
                  {government.icon}
                </span>

                <span className="leadership-government-name">
                  {government.name}
                </span>

                <span className="leadership-government-period">
                  {government.subtitle}
                </span>

                <span className="leadership-government-description">
                  {government.description}
                </span>

                <span className="leadership-government-action">
                  Explore schemes →
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Scheme Directory */}
        <section className="leadership-schemes-section">
          <div className="leadership-list-heading">
            <div>
              <span className="leadership-section-kicker">
                GOVERNMENT DIRECTORY
              </span>

              <h2>{activeGovernment?.name}</h2>

              <p>{activeGovernment?.description}</p>
            </div>

            <div className="leadership-scheme-count">
              {filteredSchemes.length} Results
            </div>
          </div>

          {/* Search */}
          <div className="leadership-search-box">
            <span>🔎</span>

            <input
              type="text"
              placeholder="Search schemes, benefits, categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="leadership-message">
              <div className="leadership-spinner"></div>
              <p>Loading government schemes...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="leadership-error">
              <h3>Unable to load schemes</h3>

              <p>{error}</p>

              <button
                onClick={() =>
                  setRetryCount((count) => count + 1)
                }
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty Search */}
          {!loading && !error && filteredSchemes.length === 0 && (
            <div className="leadership-empty">
              <span>📂</span>

              <h3>No schemes found</h3>

              <p>Try another search term.</p>
            </div>
          )}

          {/* Scheme Cards */}
          {!loading && !error && filteredSchemes.length > 0 && (
            <div className="leadership-scheme-grid">
              {filteredSchemes.map((scheme) => (
                <article
                  className="leadership-scheme-card"
                  key={scheme.id}
                >
                  <div className="leadership-card-top">
                    <span className="leadership-category">
                      {scheme.scheme_type || "Government Scheme"}
                    </span>

                    <StatusBadge status={scheme.current_status} />
                  </div>

                  <h3>{scheme.scheme_name}</h3>

                  <p className="leadership-scheme-description">
                    {scheme.description}
                  </p>

                  <div className="leadership-card-benefit">
                    <strong>Key Benefit</strong>

                    <p>
                      {scheme.benefits || "Details not available."}
                    </p>
                  </div>

                  <div className="leadership-card-footer">
                    <StatusBadge
                      status={scheme.application_status}
                      type="application"
                    />

                    <button
                      className="leadership-details-btn"
                      onClick={() => setSelectedScheme(scheme)}
                    >
                      View Details →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Disclaimer */}
        <div className="leadership-disclaimer">
          <strong>Important information:</strong> Scheme information is
          provided for awareness and reference. Announced, proposed,
          implemented and active schemes are different statuses. Application
          availability can change. Always verify current eligibility and
          application instructions through the relevant official government
          department or portal.
        </div>
      </main>

      {/* Scheme Details Modal */}
      {selectedScheme && (
        <div
          className="leadership-modal-overlay"
          onClick={() => setSelectedScheme(null)}
        >
          <div
            className="leadership-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="leadership-modal-header">
              <div>
                <span className="leadership-section-kicker">
                  SCHEME INFORMATION
                </span>

                <h2>{selectedScheme.scheme_name}</h2>
              </div>

              <button
                className="leadership-modal-close"
                onClick={() => setSelectedScheme(null)}
                aria-label="Close details"
              >
                ✕
              </button>
            </div>

            {/* Status */}
            <div className="leadership-modal-status">
              <StatusBadge status={selectedScheme.current_status} />

              <StatusBadge
                status={selectedScheme.application_status}
                type="application"
              />
            </div>

            {/* About */}
            <div className="leadership-detail-block">
              <h3>About the Scheme</h3>

              <p>
                {selectedScheme.description || "Not available."}
              </p>
            </div>

            {/* Benefits */}
            <div className="leadership-detail-block">
              <h3>Benefits</h3>

              <p>
                {selectedScheme.benefits || "Not available."}
              </p>
            </div>

            {/* Eligibility */}
            <div className="leadership-detail-block">
              <h3>Eligibility</h3>

              <p>
                {selectedScheme.eligibility || "Not available."}
              </p>
            </div>

            {/* Documents */}
            <div className="leadership-detail-block">
              <h3>Required Documents</h3>

              <p>
                {selectedScheme.required_documents || "Not available."}
              </p>
            </div>

            {/* Application Process */}
            <div className="leadership-detail-block">
              <h3>Application Process</h3>

              <p>
                {selectedScheme.application_process || "Not available."}
              </p>
            </div>

            {/* Scheme Information */}
            <div className="leadership-detail-meta">
              <p>
                <strong>Government:</strong>{" "}
                {selectedScheme.government_name}
              </p>

              <p>
                <strong>Department:</strong>{" "}
                {selectedScheme.department || "Not specified"}
              </p>

              <p>
                <strong>Launch date:</strong>{" "}
                {formatDate(selectedScheme.launch_date)}
              </p>

              <p>
                <strong>Last verified:</strong>{" "}
                {formatDate(selectedScheme.last_verified)}
              </p>
            </div>

            {/* Additional Notes */}
            {selectedScheme.additional_notes && (
              <div className="leadership-detail-block">
                <h3>Additional Notes</h3>

                <p>{selectedScheme.additional_notes}</p>
              </div>
            )}

            {/* Official Links */}
            <div className="leadership-modal-links">
              {selectedScheme.official_website && (
                <a
                  href={selectedScheme.official_website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Website ↗
                </a>
              )}

              {selectedScheme.source_url && (
                <a
                  href={selectedScheme.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source / Government Notification ↗
                </a>
              )}
            </div>

            <button
              className="leadership-modal-done"
              onClick={() => setSelectedScheme(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadershipSchemes;