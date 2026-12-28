
import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);

      const roles = await login(username.trim(), password);

      if (roles.includes("ADMIN")) {
        navigate("/admin/dashboard", { replace: true });
      } else if (roles.includes("HR")) {
        navigate("/hr/dashboard", { replace: true });
      } else if (roles.includes("MANAGER")) {
        navigate("/manager/dashboard", { replace: true });
      } else if (roles.includes("EMPLOYEE")) {
        navigate("/employee/dashboard", { replace: true });
      } else {
        setError("User role is not recognized.");
      }
    } catch (err) {
      console.error("Login error:", err.response || err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="brand">
          <div className="brand-icon">P</div>
          <span>PeopleFlow</span>
        </div>

        <div className="login-intro">
          <h1>People are the heart of every business.</h1>
          <p>
            Manage your workforce, empower your people
            and build a better workplace with PeopleFlow.
          </p>
        </div>

        <div className="login-footer">
          © 2026 PeopleFlow. All rights reserved.
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">
          <div className="login-heading">
            <h2>Welcome Back</h2>
            <p>Please enter your account details to sign in.</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p style={{ color: "#dc2626", marginTop: "12px" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="login-security">
            Secure access to your PeopleFlow account.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
