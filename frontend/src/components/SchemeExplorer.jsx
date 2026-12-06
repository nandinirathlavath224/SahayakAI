import { useEffect, useState } from "react";
import "./SchemeExplorer.css";
import SchemeFinder from "./SchemeFinder";
import API_URL from "../config";

const SCHEME_API = `${API_URL}/schemes`;

function SchemeExplorer({ onBackHome }) {
  const [schemes, setSchemes] = useState([]);
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [governmentLevel, setGovernmentLevel] = useState("");
  const [state, setState] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedScheme, setSelectedScheme] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch schemes from PostgreSQL through backend API
  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: "9"
        });

        if (appliedSearch) params.append("search", appliedSearch);
        if (category) params.append("category", category);

        if (governmentLevel) {
          params.append("government_level", governmentLevel);
        }

        if (state) params.append("state", state);

        const response = await fetch(`${API_URL}/schemes?${params.toString()}`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load schemes.");
        }

        setSchemes(data.schemes || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);

      } catch (err) {
        setError(err.message || "Unable to connect to Sahayak AI.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, [page, appliedSearch, category, governmentLevel, state]);

  // Search schemes
  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  // Reset filters
  const clearFilters = () => {
    setSearch("");
    setAppliedSearch("");
    setCategory("");
    setGovernmentLevel("");
    setState("");
    setPage(1);
    setSelectedScheme(null);
  };

  // Load individual scheme details
  const openSchemeDetails = async (schemeId) => {
    try {
      setDetailsLoading(true);
      setError("");
      setSelectedScheme(null);

     const response = await fetch(`${SCHEME_API}/${schemeId}`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load scheme details.");
      }

      setSelectedScheme(data.scheme);

    } catch (err) {
      setError(err.message || "Unable to load scheme details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  // Format verification date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  // Scheme details page
  if (selectedScheme) {
    return (
      <div className="explorer-page">

        <header className="explorer-header">
          <button
            className="explorer-back"
            onClick={() => setSelectedScheme(null)}
          >
            ← Back to Schemes
          </button>

          <div className="explorer-brand">
            <span className="explorer-logo">S</span>
            <span className="explorer-brand-title">SAHAYAK AI</span>
          </div>
        </header>

        <main className="scheme-detail-container">

          <div className="detail-heading">
            <span className="detail-category">
              {selectedScheme.category || "Government Scheme"}
            </span>

            <h1>{selectedScheme.name}</h1>

            <div className="detail-badges">
              <span className="government-badge">
                {selectedScheme.government_level} Government
              </span>

              <span className="verification-badge">
                {selectedScheme.verification_status === "verified"
                  ? "✓ Source Verified"
                  : "Verification Pending"}
              </span>
            </div>

            <p>{selectedScheme.description}</p>
          </div>

          <section className="detail-section">
            <h2>📍 Scheme Information</h2>

            <div className="detail-info-grid">
              <div>
                <span>Government Level</span>
                <strong>{selectedScheme.government_level}</strong>
              </div>

              <div>
                <span>Applicable State</span>
                <strong>
                  {selectedScheme.state_scope === "ALL"
                    ? "All India"
                    : selectedScheme.state_scope}
                </strong>
              </div>

              <div>
                <span>Category</span>
                <strong>{selectedScheme.category || "Not specified"}</strong>
              </div>

              <div>
                <span>Last Verified</span>
                <strong>
                  {formatDate(selectedScheme.last_verified_at)}
                </strong>
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2>🎁 Benefits</h2>
            <p>
              {selectedScheme.benefits || "Information not available."}
            </p>
          </section>

          <section className="detail-section">
            <h2>✅ Eligibility Criteria</h2>

            {selectedScheme.eligibility?.length > 0 ? (
              <div className="eligibility-list">
                {selectedScheme.eligibility.map((item, index) => (
                  <div className="eligibility-item" key={index}>
                    <h3>{item.criterion_name}</h3>
                    <strong>{item.criterion_value}</strong>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>
                Detailed eligibility criteria are not currently available.
                Please check the official government portal.
              </p>
            )}
          </section>

          <section className="detail-section">
            <h2>📄 Required Documents</h2>
            <p>
              {selectedScheme.documents_required ||
                "Please check the official portal for document requirements."}
            </p>
          </section>

          <section className="detail-section">
            <h2>🚀 How to Apply</h2>
            <p>
              {selectedScheme.application_process ||
                "Please follow the instructions on the official portal."}
            </p>
          </section>

          <section className="official-source-card">
            <h2>Official Government Source</h2>

            <p>
              {selectedScheme.source_name || "Official source"}
            </p>

            {selectedScheme.source_url && (
              <a
                href={selectedScheme.source_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Official Website ↗
              </a>
            )}
          </section>

          <div className="detail-disclaimer">
            Important: This information is provided for guidance.
            Final eligibility and approval are determined by the
            relevant government department.
          </div>

        </main>
      </div>
    );
  }

  // Scheme Explorer main page
  return (
    <div className="explorer-page">

      <header className="explorer-header">

        <button className="explorer-back" onClick={onBackHome}>
          ← Back to Home
        </button>

        <div className="explorer-brand">
          <span className="explorer-logo">S</span>
          <span className="explorer-brand-title">SAHAYAK AI</span>
        </div>

        <span className="explorer-header-label">
          Government Scheme Portal
        </span>

      </header>

      <section className="explorer-hero">

        <span className="explorer-eyebrow">
          DISCOVER GOVERNMENT SUPPORT
        </span>

        <h1>
          Explore Government
          <span> Schemes & Benefits</span>
        </h1>

        <p>
          Find government assistance, understand eligibility,
          discover required documents and access official application portals.
        </p>

        <div className="explorer-stats">
          <div>
            <strong>{total}</strong>
            <span>Available Records</span>
          </div>

          <div>
            <strong>Central + State</strong>
            <span>Government Coverage</span>
          </div>

          <div>
            <strong>Official Sources</strong>
            <span>Source-linked Information</span>
          </div>
        </div>

      </section>

      {/* AI POWERED SCHEME FINDER */}
      <SchemeFinder />

      <main className="explorer-content">

        <section className="explorer-search-section">

          <h2>Find the Right Scheme for You</h2>

          <form className="explorer-search" onSubmit={handleSearch}>
            <span>🔍</span>

            <input
              type="text"
              placeholder="Search scholarships, healthcare, farmers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">Search Schemes</button>
          </form>

          <div className="explorer-filters">

            <select
              value={governmentLevel}
              onChange={(e) => {
                setGovernmentLevel(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Government Schemes</option>
              <option value="Central">Central Government</option>
              <option value="State">State Government</option>
            </select>

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Categories</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Business">Business</option>
              <option value="Education">Education</option>
              <option value="Employment">Employment</option>
              <option value="Energy">Energy</option>
              <option value="Financial Inclusion">Financial Inclusion</option>
              <option value="Fisheries">Fisheries</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Housing">Housing</option>
              <option value="Insurance">Insurance</option>
              <option value="Pensions">Pensions</option>
              <option value="Rural Development">Rural Development</option>
              <option value="Social Welfare">Social Welfare</option>
              <option value="Women">Women</option>
            </select>

            <select
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All States</option>
              <option value="Telangana">Telangana</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Kerala">Kerala</option>
              <option value="Delhi">Delhi</option>
            </select>

            <button
              className="filter-reset"
              type="button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>

          </div>

        </section>

        <section className="explorer-results">

          <div className="explorer-results-heading">
            <div>
              <span>SCHEME DIRECTORY</span>
              <h2>Available Government Schemes</h2>
            </div>

            <span>{total} result(s)</span>
          </div>

          {loading && (
            <div className="explorer-message">
              <div className="explorer-spinner"></div>
              <p>Loading government schemes...</p>
            </div>
          )}

          {error && (
            <div className="explorer-error">
              {error}
            </div>
          )}

          {!loading && !error && schemes.length === 0 && (
            <div className="explorer-empty">
              <h3>No schemes found</h3>
              <p>Try changing your search or filters.</p>

              <button onClick={clearFilters}>
                Show All Schemes
              </button>
            </div>
          )}

          {!loading && schemes.length > 0 && (
            <div className="explorer-grid">

              {schemes.map((scheme) => (
                <article className="explorer-card" key={scheme.id}>

                  <div className="explorer-card-top">
                    <span className="card-category">
                      {scheme.category || "General"}
                    </span>

                    <span className={
                      scheme.verification_status === "verified"
                        ? "card-verified"
                        : "card-unverified"
                    }>
                      {scheme.verification_status === "verified"
                        ? "✓ Verified"
                        : "Not Verified"}
                    </span>
                  </div>

                  <span className="card-government">
                    {scheme.government_level} Government
                  </span>

                  <h3>{scheme.name}</h3>

                  <p>{scheme.description}</p>

                  <div className="card-state">
                    📍 {scheme.state_scope === "ALL"
                      ? "All India"
                      : scheme.state_scope}
                  </div>

                  <button
                    className="card-details-btn"
                    onClick={() => openSchemeDetails(scheme.id)}
                  >
                    View Scheme Details →
                  </button>

                </article>
              ))}

            </div>
          )}

          {!loading && totalPages > 1 && (
            <div className="explorer-pagination">

              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                ← Previous
              </button>

              <span>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next →
              </button>

            </div>
          )}

        </section>

      </main>

      {detailsLoading && (
        <div className="explorer-loading-overlay">
          Loading scheme details...
        </div>
      )}

      <footer className="explorer-footer">
        <h3>Sahayak AI</h3>
        <p>Making Government Benefits Accessible to Everyone.</p>
        <span>
          Information is guidance, not an official eligibility decision.
        </span>
      </footer>

    </div>
  );
}

export default SchemeExplorer;