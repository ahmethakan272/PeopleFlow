import "./CreateUser.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

function CreateUser() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [enabled, setEnabled] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (username.trim().length < 3) {
      setError("Username must contain at least 3 characters.");
      return;
    }

    if (password.length < 8 || password.length > 100) {
      setError("Password must contain between 8 and 100 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!role) {
      setError("Please select a role.");
      return;
    }

    const userData = {
      username: username.trim(),
      email: email.trim(),
      password,
      roles: [role],
      enabled,
    };

    try {
      setLoading(true);
      await api.post("/users", userData);
      alert("User created successfully!");
      navigate("/users");
    } catch (err) {
      console.error("User creation error:", err.response || err);
      setError(
        err.response?.data?.message || "User could not be created."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-user-main">
        <Topbar
          title="Create New User"
          subtitle="Administration / Users / Create User"
        />

        <section className="create-user-content">
          <div className="create-user-top-actions">
            <div className="create-user-heading">
              <div>
                <h1>Create New User</h1>
                <p>
                  Create a system account and assign access permissions.
                </p>
              </div>
            </div>

            <Link to="/users" className="create-user-back-button">
              <ArrowLeft size={16} />
              Back to Users
            </Link>
          </div>

          <div className="create-user-info">
            <span className="info-icon">i</span>
            <div>
              <strong>Account Information</strong>
              <p>
                Fill in the required details to create a new
                PeopleFlow user account.
              </p>
            </div>
          </div>

          <form className="create-user-form" onSubmit={handleSubmit}>
            <div className="create-user-section">
              <h2>Account Information</h2>
              <p className="section-description">
                Basic information about the account holder.
              </p>

              <div className="create-user-grid">
                <div className="create-user-field">
                  <label>Username *</label>
                  <input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    minLength={3}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="create-user-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="example@peopleflow.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    maxLength={150}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="create-user-section">
              <h2>Account Credentials</h2>
              <p className="section-description">
                Set the login credentials for this account.
              </p>

              <div className="create-user-grid">
                <div className="create-user-field">
                  <label>Password *</label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="create-user-field">
                  <label>Confirm Password *</label>
                  <input
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="password-hint">
                Password must contain at least 8 characters.
              </div>
            </div>

            <div className="create-user-section">
              <h2>Role & Permissions</h2>
              <p className="section-description">
                Choose one access role for this user.
              </p>

              <div className="create-user-grid">
                <div className="create-user-field">
                  <label>User Role *</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                  >
                    <option value="">Select a role</option>
                    <option value="ADMIN">ADMIN</option>
                    <option value="HR">HR</option>
                    <option value="MANAGER">MANAGER</option>
                    <option value="EMPLOYEE">EMPLOYEE</option>
                  </select>
                </div>

                <div className="create-user-field">
                  <label>Account Status</label>
                  <select
                    value={enabled ? "ACTIVE" : "INACTIVE"}
                    onChange={(e) =>
                      setEnabled(e.target.value === "ACTIVE")
                    }
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="role-information">
                <strong>Role Information</strong>
                <p>Administrator: Full system access.</p>
                <p>HR: Employee, department and HR operations access.</p>
                <p>Manager: Access to assigned team and approval functions.</p>
                <p>Employee: Access to personal information and requests.</p>
              </div>
            </div>

            {error && (
              <p style={{ color: "#dc2626", marginTop: "12px" }}>
                {error}
              </p>
            )}

            <div className="create-user-actions">
              <Link to="/users" className="create-user-cancel">
                Cancel
              </Link>

              <button
                type="submit"
                className="create-user-submit"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create User"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default CreateUser;