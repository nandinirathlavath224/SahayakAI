import { useState } from "react";
import "./Login.css";
import API_URL from "../config";

function Login({ onLoginSuccess, onRegisterClick, onBackHome }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      localStorage.setItem("sahayakToken", data.token);
      localStorage.setItem("sahayakUser", JSON.stringify(data.user));

      onLoginSuccess(data.user);
    } catch (error) {
      setError(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <button className="back-home-btn" onClick={onBackHome}>
          ← Back to Home
        </button>

        <div className="auth-logo">S</div>

        <h1>Welcome Back!</h1>

        <p className="auth-subtitle">
          Login to continue with Sahayak AI.
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button onClick={onRegisterClick}>Create Account</button>
        </p>

        <p className="auth-footer">
          Making Government Benefits Accessible to Everyone.
        </p>

      </div>
    </div>
  );
}

export default Login;