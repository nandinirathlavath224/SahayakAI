import { useState } from "react";
import "./EligibilityChecker.css";

const API_URL = "http://localhost:5000/api";

function EligibilityChecker() {
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    state: "",
    educationLevel: "",
    income: "",
    monthlyIncome: "",
    occupation: "",
    applicantCategory: "",
    beneficiaryType: "",

    // Financial and employment details
    bankAccount: "",
    incomeTaxPayer: "",
    epfoMembership: "",
    esicMembership: "",
    npsMembership: "",
    existingPensionCoverage: "",

    // Household details
    existingLpgConnection: "",
    householdEconomicCategory: "",

    // Maternal health details
    pregnancyStatus: "",
    maternityBenefitStatus: "",

    // Indiramma Indlu details
    bplFamily: "",
    houseSiteAvailability: "",
    telanganaResidency: "",
    housingCondition: ""
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResults(null);
    setError("");

    try {
      const response = await fetch(`${API_URL}/schemes/match`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          age: formData.age,
          gender: formData.gender,
          state: formData.state,
          educationLevel: formData.educationLevel,
          applicantCategory: formData.applicantCategory,
          beneficiaryType: formData.beneficiaryType,

          // Income
          annualIncome: formData.income,
          monthlyIncome: formData.monthlyIncome,

          // Occupation and financial details
          occupation: formData.occupation,
          bankAccount: formData.bankAccount,
          incomeTaxPayer: formData.incomeTaxPayer,

          // Employment and pension details
          epfoMembership: formData.epfoMembership,
          esicMembership: formData.esicMembership,
          npsMembership: formData.npsMembership,
          existingPensionCoverage: formData.existingPensionCoverage,

          // Household details
          existingLpgConnection: formData.existingLpgConnection,
          householdEconomicCategory:
            formData.householdEconomicCategory,

          // Maternal health details
          pregnancyStatus: formData.pregnancyStatus,
          maternityBenefitStatus: formData.maternityBenefitStatus,

          // Indiramma Indlu details
          bplFamily: formData.bplFamily,
          houseSiteAvailability: formData.houseSiteAvailability,
          telanganaResidency: formData.telanganaResidency,
          housingCondition: formData.housingCondition
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to match schemes.");
      }

      setResults(data);

    } catch (err) {
      setError(
        err.message || "Unable to connect to the Sahayak AI server."
      );
    } finally {
      setLoading(false);
    }
  };

  // Render individual matching scheme cards
  const renderSchemeCard = (scheme) => (
    <article className="scheme-match-card" key={scheme.id}>
      <div className="scheme-match-card-header">
        <div>
          <span className="scheme-category-tag">
            {scheme.category || "Government Scheme"}
          </span>

          <h4>{scheme.name}</h4>
        </div>

        <span className={`scheme-status-badge ${scheme.match_status}`}>
          {scheme.match_status === "matching"
            ? "Requirements Matched"
            : scheme.match_status === "potential"
              ? "Needs Review"
              : "Requirements Not Matched"}
        </span>
      </div>

      <p className="scheme-match-description">
        {scheme.description}
      </p>

      <div className="scheme-match-progress">
        <strong>
          {scheme.matched_count} of {scheme.total_criteria} criteria matched
        </strong>

        <div className="scheme-progress-track">
          <div
            className="scheme-progress-fill"
            style={{
              width: `${
                scheme.total_criteria > 0
                  ? (scheme.matched_count / scheme.total_criteria) * 100
                  : 0
              }%`
            }}
          />
        </div>
      </div>

      <div className="scheme-criteria-list">
        {scheme.criteria_results.map((criterion) => (
          <div
            className={`scheme-criterion ${criterion.status}`}
            key={criterion.id}
          >
            <span>
              {criterion.status === "matched"
                ? "✓"
                : criterion.status === "not_matched"
                  ? "✕"
                  : "!"}
            </span>

            <div>
              <strong>{criterion.criterion_name}</strong>

              <p>{criterion.explanation}</p>

              {criterion.description && (
                <small>{criterion.description}</small>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="scheme-match-footer">
        <span>
          Database status: {scheme.verification_status}
        </span>

        {scheme.source_url && (
          <a
            href={scheme.source_url}
            target="_blank"
            rel="noreferrer"
          >
            Official source ↗
          </a>
        )}
      </div>

      <p className="scheme-verification-note">
        This is a preliminary database comparison, not confirmation of
        government eligibility or approval.
      </p>
    </article>
  );

  // Reusable Yes/No field
  const renderYesNoField = (name, label) => (
    <div className="form-group" key={name}>
      <label>{label}</label>

      <select
        name={name}
        value={formData[name]}
        onChange={handleChange}
      >
        <option value="">Select your answer</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
    </div>
  );

  return (
    <section className="eligibility-section" id="eligibility">
      <div className="eligibility-container">

        {/* PAGE HEADING */}

        <div className="eligibility-heading">
          <span className="eligibility-eyebrow">
            SAHAYAK AI • SMART RECOMMENDATIONS
          </span>

          <h2>Smart Scheme Eligibility Matching</h2>

          <p>
            Discover government schemes by comparing your profile
            with the eligibility requirements available in our database.
          </p>
        </div>

        <form className="eligibility-form" onSubmit={handleSubmit}>

          {/* SECTION 1: PERSONAL INFORMATION */}

          <div className="housing-details-section">
            <div className="housing-details-heading">
              <span className="eligibility-eyebrow">
                SECTION 1
              </span>

              <h3>Personal Information</h3>

              <p>Enter your basic details.</p>
            </div>

            <div className="form-group">
              <label>Age (Optional)</label>

              <input
                type="number"
                name="age"
                min="1"
                max="120"
                placeholder="Enter your age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Gender (Optional)</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>State *</label>

              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="">Select your state</option>
                <option value="Telangana">Telangana</option>
                <option value="Andhra Pradesh">Andhra Pradesh</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Education Level *</label>

              <select
                name="educationLevel"
                value={formData.educationLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select education level</option>
                <option value="Post-matric education">
                  Post-matric education
                </option>
                <option value="Pre-matric education">
                  Pre-matric education
                </option>
                <option value="Other / Not sure">
                  Other / Not sure
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Applicant Category *</label>

              <select
                name="applicantCategory"
                value={formData.applicantCategory}
                onChange={handleChange}
                required
              >
                <option value="">Select your category</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="BC">BC</option>
                <option value="EBC">EBC</option>
                <option value="Minorities">Minorities</option>
                <option value="Students with disabilities">
                  Students with disabilities
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Beneficiary Type (Optional)</label>

              <select
                name="beneficiaryType"
                value={formData.beneficiaryType}
                onChange={handleChange}
              >
                <option value="">Select beneficiary type</option>

                <optgroup label="Maternal Health">
                  <option value="Pregnant women">Pregnant Woman</option>
                  <option value="Lactating women">Lactating Mother</option>
                </optgroup>

                <optgroup label="Aasara Pension Categories">
                  <option value="Old age">Senior Citizen</option>
                  <option value="Widow">Widow</option>
                  <option value="Persons with disabilities">
                    Person with Disability
                  </option>
                  <option value="Weavers">Weaver</option>
                  <option value="Toddy tappers">Toddy Tapper</option>
                  <option value="Persons with HIV-AIDS">
                    Person with HIV/AIDS
                  </option>
                  <option value="Beedi workers">Beedi Worker</option>
                  <option value="Single women">Single Woman</option>
                  <option value="Filaria patients">Filaria Patient</option>
                </optgroup>

                <option value="Other">Other / Not Applicable</option>
              </select>
            </div>
          </div>

          {/* SECTION 2: INCOME AND EMPLOYMENT */}

          <div className="housing-details-section">
            <div className="housing-details-heading">
              <span className="eligibility-eyebrow">
                SECTION 2
              </span>

              <h3>Income and Employment Details</h3>

              <p>
                These details help compare your profile with recorded
                financial and employment requirements.
              </p>
            </div>

            <div className="form-group">
              <label>Annual Family Income (Optional)</label>

              <input
                type="number"
                name="income"
                min="0"
                placeholder="Annual income in rupees"
                value={formData.income}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Monthly Personal Income (Optional)</label>

              <input
                type="number"
                name="monthlyIncome"
                min="0"
                placeholder="Monthly income in rupees"
                value={formData.monthlyIncome}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Occupation (Optional)</label>

              <select
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
              >
                <option value="">Select occupation</option>
                <option value="Student">Student</option>
                <option value="Farmer">Farmer</option>
                <option value="Unorganised worker">Unorganised Worker</option>
                <option value="Street vendor">Street Vendor</option>
                <option value="Artisan">Artisan</option>
                <option value="Weaver">Weaver</option>
                <option value="Toddy tapper">Toddy Tapper</option>
                <option value="Beedi worker">Beedi Worker</option>
                <option value="Employed">Employed</option>
                <option value="Self-employed">Self-employed</option>
                <option value="Unemployed">Unemployed</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {renderYesNoField(
              "incomeTaxPayer",
              "Are you an income-tax payer?"
            )}
          </div>

          {/* SECTION 3: BANKING AND SOCIAL SECURITY */}

          <div className="housing-details-section">
            <div className="housing-details-heading">
              <span className="eligibility-eyebrow">
                SECTION 3
              </span>

              <h3>Banking and Social Security</h3>

              <p>
                Answer these optional questions about your bank account
                and existing employment or pension coverage.
              </p>
            </div>

            {renderYesNoField(
              "bankAccount",
              "Do you have a bank or post-office savings account?"
            )}

            {renderYesNoField(
              "epfoMembership",
              "Are you covered under EPFO?"
            )}

            {renderYesNoField(
              "esicMembership",
              "Are you covered under ESIC?"
            )}

            {renderYesNoField(
              "npsMembership",
              "Are you a member of NPS?"
            )}

            {renderYesNoField(
              "existingPensionCoverage",
              "Do you already receive pension benefits?"
            )}
          </div>

          {/* SECTION 4: HOUSEHOLD INFORMATION */}

          <div className="housing-details-section">
            <div className="housing-details-heading">
              <span className="eligibility-eyebrow">
                SECTION 4
              </span>

              <h3>Household Information</h3>

              <p>Provide details about your household.</p>
            </div>

            {renderYesNoField(
              "existingLpgConnection",
              "Does your household already have an LPG connection?"
            )}

            <div className="form-group">
              <label>Household Economic Category (Optional)</label>

              <select
                name="householdEconomicCategory"
                value={formData.householdEconomicCategory}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option value="BPL">BPL</option>
                <option value="APL">APL</option>
                <option value="Other">Other / Not Sure</option>
              </select>
            </div>
          </div>

          {/* SECTION 5: MATERNAL HEALTH */}

          <div className="housing-details-section">
            <div className="housing-details-heading">
              <span className="eligibility-eyebrow">
                SECTION 5
              </span>

              <h3>Maternal Health Information</h3>

              <p>
                Complete these questions only if they apply to you.
              </p>
            </div>

            <div className="form-group">
              <label>Pregnancy Status (Optional)</label>

              <select
                name="pregnancyStatus"
                value={formData.pregnancyStatus}
                onChange={handleChange}
              >
                <option value="">Select status</option>
                <option value="Pregnant">Currently Pregnant</option>
                <option value="Not pregnant">Not Pregnant</option>
              </select>
            </div>

            <div className="form-group">
              <label>
                Are you currently receiving maternity benefits?
              </label>

              <select
                name="maternityBenefitStatus"
                value={formData.maternityBenefitStatus}
                onChange={handleChange}
              >
                <option value="">Select answer</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>

          {/* SECTION 6: INDIRAMMA INDLU */}

          <div className="housing-details-section">
            <div className="housing-details-heading">
              <span className="eligibility-eyebrow">
                TELANGANA HOUSING SCHEME
              </span>

              <h3>Indiramma Indlu Housing Details</h3>

              <p>
                Answer these optional questions to compare your
                household details with the recorded Indiramma Indlu
                requirements.
              </p>
            </div>

            {renderYesNoField(
              "bplFamily",
              "Does your household have a BPL Food Security Card?"
            )}

            {renderYesNoField(
              "houseSiteAvailability",
              "Do you have your own house site or a government-provided site?"
            )}

            {renderYesNoField(
              "telanganaResidency",
              "Are you a resident of Telangana?"
            )}

            <div className="form-group">
              <label>What is your current housing condition?</label>

              <select
                name="housingCondition"
                value={formData.housingCondition}
                onChange={handleChange}
              >
                <option value="">Select housing condition</option>
                <option value="Hut">Hut</option>
                <option value="Thatched house">Thatched house</option>
                <option value="Semi-permanent house">
                  Semi-permanent house
                </option>
                <option value="Rented house">Rented house</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="eligibility-submit"
            disabled={loading}
          >
            {loading ? "Analyzing Schemes..." : "Find Matching Schemes →"}
          </button>

        </form>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="eligibility-result eligibility-error">
            <h3>Unable to Match Schemes</h3>
            <p>{error}</p>
          </div>
        )}

        {/* PERSONALIZED MATCHING RESULTS */}

        {results && (
          <div className="multi-scheme-results">

            <div className="results-dashboard-heading">
              <span className="eligibility-eyebrow">
                YOUR PERSONALIZED RESULTS
              </span>

              <h3>Your Matching Government Schemes</h3>

              <p>
                These schemes match all currently recorded eligibility
                requirements against the details you provided.
              </p>
            </div>

            {/* MATCHING SCHEME COUNT */}

            <div className="scheme-summary-grid">
              <div className="scheme-summary-card">
                <span>Schemes Matching Your Profile</span>
                <strong>{results.results.matching.length}</strong>
              </div>
            </div>

            {/* SHOW ONLY MATCHING SCHEMES */}

            {results.results.matching.length > 0 ? (
              <section className="scheme-results-section matching-section">

                <div className="scheme-results-heading">
                  <div>
                    <h3>Eligible Scheme Matches</h3>

                    <p>
                      These schemes passed all recorded eligibility checks.
                    </p>
                  </div>

                  <span className="scheme-results-count">
                    {results.results.matching.length}
                  </span>
                </div>

                <div className="scheme-results-grid">
                  {results.results.matching.map(renderSchemeCard)}
                </div>

              </section>
            ) : (
              <div className="scheme-empty-state">
                <h3>No Matching Schemes Found</h3>

                <p>
                  We couldn't find schemes that satisfy all the recorded
                  eligibility requirements for your profile.
                  You can review your details and try again.
                </p>
              </div>
            )}

            {/* ELIGIBILITY INFORMATION */}

            <div className="scheme-data-notice">
              <strong>Important Eligibility Information</strong>

              <p>
                {results.summary.schemes_without_criteria} active schemes
                could not be assessed because structured eligibility
                criteria are unavailable.
              </p>

              <p>
                These results are preliminary database comparisons.
                Please verify the official eligibility conditions before
                applying.
              </p>
            </div>

          </div>
        )}

        {/* DISCLAIMER */}

        <p className="eligibility-disclaimer">
          Sahayak AI provides preliminary scheme recommendations based
          on available database information. Final eligibility and
          approval are determined by the relevant government department.
        </p>

      </div>
    </section>
  );
}

export default EligibilityChecker;