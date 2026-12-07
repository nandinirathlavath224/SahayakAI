import { useEffect, useState } from "react";
import "./App.css";
import schemes from "./data/schemes";
import API_URL from "./config";

import EligibilityChecker from "./components/EligibilityChecker";
import Login from "./components/Login";
import Register from "./components/Register";
import SchemeExplorer from "./components/SchemeExplorer";
import ChatAssistant from "./components/ChatAssistant";
import DocumentChecklist from "./components/DocumentChecklist";
import ApplicationTracker from "./components/ApplicationTracker";
import NotificationBell from "./components/NotificationBell";
import LeadershipSchemes from "./components/LeadershipSchemes";

// Scheme highlights for all six categories
const schemeHighlights = {
  education: [
    ["🎓", "Scholarship and financial assistance opportunities"],
    ["📚", "Educational support for eligible students"],
    ["🏫", "School and higher education benefits"],
    ["💻", "Digital learning and skill development support"]
  ],

  healthcare: [
    ["🏥", "Healthcare assistance programmes"],
    ["💊", "Medical support for individuals"],
    ["👨‍👩‍👧", "Support for eligible families"],
    ["📋", "Programme-specific eligibility conditions"]
  ],

  women: [
    ["👩", "Women empowerment programmes"],
    ["💰", "Financial assistance opportunities"],
    ["🎓", "Education and skill development support"],
    ["🤱", "Maternal and child welfare programmes"]
  ],

  agriculture: [
    ["🌾", "Farmer financial assistance opportunities"],
    ["🚜", "Agricultural equipment subsidies"],
    ["💧", "Irrigation and water resource support"],
    ["🌱", "Crop development and farming assistance"]
  ],

  employment: [
    ["💼", "Employment and job opportunities"],
    ["🛠️", "Skill development programmes"],
    ["📋", "Vocational and professional training"],
    ["🚀", "Self-employment assistance opportunities"]
  ],

  housing: [
    ["🏠", "Affordable housing opportunities"],
    ["💰", "Housing financial assistance"],
    ["🏗️", "Home construction support"],
    ["🔑", "Housing benefits for eligible families"]
  ]
};

function App() {
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");

  // Current logged-in user
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("sahayakUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Authentication loading state
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Scheme categories and their highlighted points
  const categories = [
    {
      icon: "🎓",
      title: "Education",
      description: "Scholarships and student benefits",
      points: [
        "🎓 Scholarships and financial aid",
        "📚 Student education support",
        "🏫 School and college benefits",
        "💻 Digital learning assistance"
      ]
    },
    {
      icon: "🏥",
      title: "Healthcare",
      description: "Health insurance and medical support",
      points: [
        "🏥 Health insurance schemes",
        "💊 Medical treatment support",
        "👨‍👩‍👧 Family healthcare benefits",
        "🩺 Preventive healthcare services"
      ]
    },
    {
      icon: "👩",
      title: "Women",
      description: "Women empowerment schemes",
      points: [
        "👩 Women empowerment programmes",
        "💰 Financial assistance schemes",
        "🎓 Education and skill development",
        "🤱 Maternal and child welfare"
      ]
    },
    {
      icon: "🌾",
      title: "Agriculture",
      description: "Farmer support and subsidies",
      points: [
        "🌾 Farmer financial assistance",
        "🚜 Agricultural equipment subsidies",
        "💧 Irrigation and water support",
        "🌱 Crop and farming support"
      ]
    },
    {
      icon: "💼",
      title: "Employment",
      description: "Jobs, training and skill development",
      points: [
        "💼 Employment opportunities",
        "🛠️ Skill development programmes",
        "📋 Vocational training assistance",
        "🚀 Self-employment support"
      ]
    },
    {
      icon: "🏠",
      title: "Housing",
      description: "Affordable housing assistance",
      points: [
        "🏠 Affordable housing schemes",
        "💰 Housing financial assistance",
        "🏗️ Home construction support",
        "🔑 Housing benefits for eligible families"
      ]
    }
  ];

  // Verify login session whenever the application loads
  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem("sahayakToken");

      if (!token) {
        localStorage.removeItem("sahayakUser");
        setCurrentUser(null);
        setIsCheckingAuth(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/auth/profile`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setCurrentUser(data.user);

          localStorage.setItem(
            "sahayakUser",
            JSON.stringify(data.user)
          );
        } else if (
          response.status === 401 ||
          response.status === 403
        ) {
          localStorage.removeItem("sahayakToken");
          localStorage.removeItem("sahayakUser");
          setCurrentUser(null);
        }
      } catch (error) {
        console.error("Session verification failed:", error);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    verifySession();
  }, []);

  // Search schemes
  const handleSearch = (event) => {
    event.preventDefault();

    setAppliedSearch(search.trim());
    setSelectedCategory("");
    setHasSearched(true);
  };

  // Filter by category
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearch("");
    setAppliedSearch("");
    setHasSearched(true);

    setTimeout(() => {
      document.getElementById("scheme-results")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setAppliedSearch("");
    setSelectedCategory("");
    setHasSearched(false);
  };

  // Find matching schemes
  const filteredSchemes = schemes.filter((scheme) => {
    const matchesCategory =
      !selectedCategory || scheme.category === selectedCategory;

    const searchText = appliedSearch.toLowerCase();

    const searchableContent = [
      scheme.name,
      scheme.category,
      scheme.description,
      scheme.eligibility,
      ...(scheme.keywords || [])
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !searchText || searchableContent.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  // Authentication loading screen
  if (isCheckingAuth) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>Checking your session...</h2>
          <p>
            Please wait while Sahayak AI verifies your login.
          </p>
        </div>
      </div>
    );
  }

  // Login page
  if (currentPage === "login") {
    return (
      <Login
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setCurrentPage("home");
        }}
        onRegisterClick={() => setCurrentPage("register")}
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  // Registration page
  if (currentPage === "register") {
    return (
      <Register
        onRegisterSuccess={() => setCurrentPage("login")}
        onLoginClick={() => setCurrentPage("login")}
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  // Scheme Explorer page
  if (currentPage === "schemeExplorer") {
    return (
      <SchemeExplorer
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  // Leadership & Government Schemes page
  if (currentPage === "leadershipSchemes") {
    return (
      <LeadershipSchemes
        onBack={() => setCurrentPage("home")}
      />
    );
  }

  // Document Checklist page
  if (currentPage === "documentChecklist") {
    return (
      <DocumentChecklist
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  // Application Tracker page
  if (currentPage === "applicationTracker") {
    return (
      <ApplicationTracker
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  // AI Chat Assistant page
  if (currentPage === "chatAssistant") {
    return (
      <ChatAssistant
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("sahayakToken");
    localStorage.removeItem("sahayakUser");

    setCurrentUser(null);
    setCurrentPage("home");
  };

  // Homepage
  return (
    <div className="app">

      {/* NAVIGATION */}
      <nav className="navbar">

        <div className="logo">
          <span className="logo-icon">S</span>

          <div>
            <h2>Sahayak AI</h2>
            <p>
              Bridging Citizens to Opportunities, Empowering Every Life
            </p>
          </div>
        </div>

        {/* MAIN NAVIGATION */}
        <div className="nav-links">

          <button
            className="login-btn"
            onClick={() => setCurrentPage("register")}
          >
            Register
          </button>

          <button
            className="login-btn"
            onClick={() => setCurrentPage("login")}
          >
            Login
          </button>

          <a className="nav-box" href="#home">
            Home
          </a>

          <button
            className="nav-box"
            onClick={() => setCurrentPage("schemeExplorer")}
          >
            Explore Schemes
          </button>

          <button
            className="nav-box"
            onClick={() => setCurrentPage("documentChecklist")}
          >
            📄 DOCUMENT CHECKLIST
          </button>

          <button
            className="nav-box"
            onClick={() => setCurrentPage("applicationTracker")}
          >
            📋 APPLICATION TRACKER
          </button>

          <a className="nav-box" href="#how-it-works">
            How It Works
          </a>

          <a className="nav-box" href="#eligibility">
            Eligibility Checker
          </a>

          <button
            className="nav-box ai-assistant-nav"
            onClick={() => setCurrentPage("chatAssistant")}
          >
            ✨ AI ASSISTANT
          </button>

          {/* LAST NAVIGATION BUTTON */}
          <button
            className="nav-box"
            onClick={() => setCurrentPage("leadershipSchemes")}
          >
            🏛️ LEADERSHIP & GOVERNMENT SCHEMES
          </button>

        </div>

        {/* LANGUAGE AND USER ACTIONS */}
        <div className="nav-actions">

          <select aria-label="Select language">
            <option>English</option>
            <option>తెలుగు</option>
            <option>हिंदी</option>
          </select>

          {currentUser && (
            <>
              <NotificationBell />

              <button
                className="nav-box"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        {/* LEFT HERO CONTENT */}
        <div className="hero-content">

          <span className="hero-badge">
            ✨ YOUR PERSONAL GOVERNMENT BENEFITS ASSISTANT
          </span>

          <h1>
            Discover Government
            <br />
            <span>Benefits Made for You.</span>
          </h1>

          <p className="hero-description">
            Find government schemes, check your eligibility and understand
            how to apply — all in one place, powered by AI.
          </p>

          {/* SEARCH BOX */}
          <form className="search-box" onSubmit={handleSearch}>

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search scholarships, farmer schemes, healthcare..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">
              Find Schemes →
            </button>

          </form>

          {/* TRUST LABELS */}
          <div className="hero-trust">
            <span>✓ Easy to understand</span>
            <span>✓ Multilingual assistance</span>
            <span>✓ Accessible to everyone</span>
          </div>

        </div>

        {/* RIGHT HERO VISUAL */}
        <div className="hero-visual">

          <div className="benefits-showcase">

            <div className="showcase-top">
              <span className="showcase-indicator"></span>
              SAHAYAK AI BENEFITS HUB
              <span className="showcase-tag">SMART ACCESS</span>
            </div>

            <h2>
              Your Benefits.
              <br />
              <span>Your Opportunities.</span>
            </h2>

            <p className="showcase-description">
              Everything you need to discover, understand and track
              government assistance — all in one place.
            </p>

            {/* SHOWCASE FEATURES */}
            <div className="showcase-features">

              <div className="showcase-feature">

                <div className="feature-icon purple">
                  ✦
                </div>

                <div>
                  <h3>AI Scheme Discovery</h3>
                  <p>Explore relevant government schemes.</p>
                </div>

                <span className="feature-arrow">↗</span>

              </div>

              <div className="showcase-feature">

                <div className="feature-icon blue">
                  ✓
                </div>

                <div>
                  <h3>Smart Eligibility Check</h3>
                  <p>Understand eligibility requirements.</p>
                </div>

                <span className="feature-arrow">↗</span>

              </div>

              <div className="showcase-feature">

                <div className="feature-icon teal">
                  ▣
                </div>

                <div>
                  <h3>Application Tracking</h3>
                  <p>Keep track of your applications.</p>
                </div>

                <span className="feature-arrow">↗</span>

              </div>

            </div>

            {/* LANGUAGE FOOTER */}
            <div className="showcase-bottom">
              <span>🌐 English</span>
              <span>తెలుగు</span>
              <span>हिंदी</span>
              <span className="showcase-ai">✦ AI Powered</span>
            </div>

          </div>

          {/* DECORATIVE ELEMENTS */}
          <div className="showcase-decoration decoration-one">
            ✦
          </div>

          <div className="showcase-decoration decoration-two">
            ✧
          </div>

        </div>

      </section>

      {/* CATEGORIES SECTION */}
      <section className="categories-section" id="schemes">

        <div className="section-heading">

          <span className="section-label">
            EXPLORE OPPORTUNITIES
          </span>

          <h2>Find Support for Every Need</h2>

          <p>
            Select a category to discover relevant government assistance.
          </p>

        </div>

        <div className="category-grid">

          {categories.map((category) => (

            <div
              className={`category-card ${
                selectedCategory === category.title ? "active-category" : ""
              }`}
              key={category.title}
              onClick={() => handleCategoryClick(category.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleCategoryClick(category.title);
                }
              }}
            >

              <div className="category-icon">
                {category.icon}
              </div>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              {/* CATEGORY HIGHLIGHTS */}
              <div className="category-highlights">

                {category.points.map((point, index) => (

                  <div
                    className="category-highlight-point"
                    key={index}
                  >
                    <span>{point}</span>
                  </div>

                ))}

              </div>

              <span className="category-arrow">
                Explore →
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* SEARCH RESULTS */}
      {hasSearched && (

        <section className="results-section" id="scheme-results">

          <div className="results-heading">

            <div>

              <span className="section-label">
                SCHEME DISCOVERY
              </span>

              <h2>
                {selectedCategory
                  ? `${selectedCategory} Schemes`
                  : "Search Results"}
              </h2>

              <p>
                {filteredSchemes.length} matching result(s) found
              </p>

            </div>

            <button
              className="clear-btn"
              onClick={clearFilters}
            >
              ✕ Clear Search
            </button>

          </div>

          {filteredSchemes.length > 0 ? (

            <div className="results-grid">

              {filteredSchemes.map((scheme) => {

                const categoryKey = scheme.category?.trim().toLowerCase();
                const highlights = schemeHighlights[categoryKey] || [];

                return (

                  <div className="scheme-card" key={scheme.id}>

                    <div className="scheme-card-top">

                      <span className="scheme-icon">
                        {scheme.icon}
                      </span>

                      <span className="demo-label">
                        DEMO DATA
                      </span>

                    </div>

                    <span className="scheme-category">
                      {scheme.category}
                    </span>

                    <h3>{scheme.name}</h3>

                    <p>{scheme.description}</p>

                    {/* CATEGORY-WISE SCHEME HIGHLIGHTS */}
                    {highlights.length > 0 && (

                      <div className="scheme-highlights">

                        {highlights.map((point, index) => (

                          <div
                            className="highlight-point"
                            key={index}
                          >
                            <span>{point[0]}</span>

                            <p>{point[1]}</p>
                          </div>

                        ))}

                      </div>

                    )}

                    <div className="eligibility-box">

                      <strong>Eligibility information</strong>

                      <p>{scheme.eligibility}</p>

                    </div>

                    <span className="scheme-note">
                      Sample information – not an official scheme listing.
                    </span>

                  </div>

                );

              })}

            </div>

          ) : (

            <div className="no-results">

              <div>🔎</div>

              <h3>No matching schemes found</h3>

              <p>
                Try another keyword or explore a different category.
              </p>

              <button onClick={clearFilters}>
                Explore All Categories
              </button>

            </div>

          )}

        </section>

      )}

      {/* ELIGIBILITY CHECKER */}
      <EligibilityChecker />

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">

        <div className="section-heading">
          <span className="section-label">SIMPLE PROCESS</span>

          <h2>How Sahayak AI Works</h2>

          <p>
            Your journey from discovering government schemes to applying
            for the right benefits — made simple with AI.
          </p>
        </div>

        <div className="steps-grid">

          {/* STEP 1 */}
          <div className="step-card">

            <span className="step-number">01</span>
            <div className="step-icon">👤</div>

            <h3>Share Your Details</h3>

            <p className="step-description">
              Tell us a little about your needs and circumstances.
            </p>

            <ul className="step-points">
              <li>Enter your personal information</li>
              <li>Select your age and location</li>
              <li>Share your income details</li>
              <li>Choose your category and occupation</li>
            </ul>

            <div className="step-footer">
              <span>📋</span> Your profile helps us understand your needs.
            </div>

          </div>

          <div className="flow-arrow">➜</div>

          {/* STEP 2 */}
          <div className="step-card">

            <span className="step-number">02</span>
            <div className="step-icon">🤖</div>

            <h3>Discover Schemes</h3>

            <p className="step-description">
              Explore relevant schemes using our AI-powered assistant.
            </p>

            <ul className="step-points">
              <li>Analyze your eligibility details</li>
              <li>Find suitable government schemes</li>
              <li>Explore central and state schemes</li>
              <li>Get personalized scheme suggestions</li>
            </ul>

            <div className="step-footer">
              <span>✨</span> Discover opportunities that match your profile.
            </div>

          </div>

          <div className="flow-arrow">➜</div>

          {/* STEP 3 */}
          <div className="step-card">

            <span className="step-number">03</span>
            <div className="step-icon">📄</div>

            <h3>Understand & Apply</h3>

            <p className="step-description">
              Review eligibility, documents and official application links.
            </p>

            <ul className="step-points">
              <li>Check scheme eligibility requirements</li>
              <li>View required documents</li>
              <li>Access official application portals</li>
              <li>Track your application progress</li>
            </ul>

            <div className="step-footer">
              <span>🎯</span> Stay informed throughout your application journey.
            </div>

          </div>

        </div>

        {/* PROCESS FLOW */}
        <div className="process-flow">

          <div className="flow-line"></div>

          <div className="flow-item">
            <span>👤</span>
            <p>Your Profile</p>
          </div>

          <div className="flow-connector">→</div>

          <div className="flow-item">
            <span>🧠</span>
            <p>AI Analysis</p>
          </div>

          <div className="flow-connector">→</div>

          <div className="flow-item">
            <span>🏛️</span>
            <p>Scheme Matching</p>
          </div>

          <div className="flow-connector">→</div>

          <div className="flow-item">
            <span>📑</span>
            <p>Application Support</p>
          </div>

          <div className="flow-connector">→</div>

          <div className="flow-item">
            <span>📊</span>
            <p>Track Progress</p>
          </div>

        </div>

      </section>

      {/* AI ASSISTANT SECTION */}
      <section className="assistant-section">

        <div>

          <span className="section-label">
            YOUR DIGITAL ASSISTANT
          </span>

          <h2>
            Government Information in Your Language.
          </h2>

          <p>
            Get help understanding government schemes in English,
            Telugu and Hindi.
          </p>

        </div>

        <button
          className="assistant-btn"
          onClick={() => setCurrentPage("chatAssistant")}
        >
          Meet Your AI Assistant →
        </button>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="logo footer-logo">

          <span className="logo-icon">S</span>

          <div>
            <h2>Sahayak AI</h2>
            <p>Benefits for Everyone</p>
          </div>

        </div>

        <p>
          Making Government Benefits Accessible to Everyone.
        </p>

        <span>
          © 2026 Sahayak AI. All rights reserved.
        </span>

      </footer>

    </div>
  );
}

export default App;