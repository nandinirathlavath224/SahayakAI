import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./SchemeFinder.css";
import API_URL from "../config";
function SchemeFinder() {
  const [formData, setFormData] = useState({
    state: "",
    category: "",
    education_level: "",
    course: "",
    occupation: "",
    annual_income: "",
    question: ""
  });

  const [recommendations, setRecommendations] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setRecommendations("");

    try {
      const response = await fetch(
        `${API_URL}/ai/scheme-finder`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            question: formData.question,
            profile: {
              state: formData.state,
              category: formData.category,
              education_level: formData.education_level,
              course: formData.course,
              occupation: formData.occupation,
              annual_income: formData.annual_income
            }
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to find schemes.");
      }

      setRecommendations(data.recommendations);

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="scheme-finder-container">

      <div className="scheme-finder-header">
        <span className="scheme-finder-badge">
          ✨ AI POWERED ASSISTANCE
        </span>

        <h1>Find Government Schemes</h1>

        <p>
          Tell us about yourself and your needs.
          Sahayak AI will help you discover potentially relevant
          government schemes.
        </p>
      </div>

      <form className="scheme-finder-form" onSubmit={handleSubmit}>

        <h2>👤 Your Details</h2>

        <div className="scheme-form-grid">

          <div className="scheme-form-group">
            <label>State</label>

            <input
              type="text"
              name="state"
              placeholder="Example: Telangana"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="scheme-form-group">
            <label>Applicant Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="BC">BC</option>
              <option value="EBC">EBC</option>
              <option value="Minority">Minority</option>
              <option value="General">General</option>
              <option value="Person with Disability">
                Person with Disability
              </option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>
          </div>

          <div className="scheme-form-group">
            <label>Education Level</label>

            <select
              name="education_level"
              value={formData.education_level}
              onChange={handleChange}
            >
              <option value="">Select education</option>
              <option value="School">School</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Diploma">Diploma</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="scheme-form-group">
            <label>Course / Qualification</label>

            <input
              type="text"
              name="course"
              placeholder="Example: B.Tech, MBA"
              value={formData.course}
              onChange={handleChange}
            />
          </div>

          <div className="scheme-form-group">
            <label>Occupation</label>

            <select
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
            >
              <option value="">Select occupation</option>
              <option value="Student">Student</option>
              <option value="Farmer">Farmer</option>
              <option value="Employed">Employed</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Self-employed">Self-employed</option>
              <option value="Homemaker">Homemaker</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="scheme-form-group">
            <label>Annual Family Income (₹)</label>

            <input
              type="number"
              name="annual_income"
              placeholder="Example: 150000"
              min="0"
              value={formData.annual_income}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="scheme-form-group scheme-question-group">
          <label>What kind of government assistance do you need?</label>

          <textarea
            name="question"
            placeholder="Example: I am an ST student studying B.Tech in Telangana. I want to know about scholarship opportunities."
            value={formData.question}
            onChange={handleChange}
            rows="5"
            required
          />
        </div>

        <button
          type="submit"
          className="scheme-finder-button"
          disabled={loading}
        >
          {loading ? "Finding Schemes..." : "✨ Find Government Schemes"}
        </button>

      </form>

      {error && (
        <div className="scheme-error">
          {error}
        </div>
      )}

      {recommendations && (
        <div className="scheme-recommendations">

          <h2>🎯 Your AI Scheme Recommendations</h2>
<div className="scheme-ai-response">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {recommendations}
  </ReactMarkdown>
</div>
          <div className="scheme-disclaimer">
            <strong>Important:</strong> These are preliminary AI-generated
            recommendations based on available database information.
            Please check the official government portal for current
            eligibility rules and final application decisions.
          </div>

        </div>
      )}

    </div>
  );
}

export default SchemeFinder;