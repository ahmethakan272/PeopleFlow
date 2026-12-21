import "./EditUser.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [enabled, setEnabled] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/users/${id}`);
        const user = response.data;

        setUsername(user.username || "");
        setEmail(user.email || "");
        setRole(user.roles?.[0] || "");
        setEnabled(user.enabled);
      } catch (err) {
        console.error("User could not be loaded:", err);
        setError("User information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !email.trim() || !role) {
      setError("Username, email and role are required.");
      return;
    }

    if (newPassword || confirmPassword || currentPassword) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        setError("Fill in all password fields to change the password.");
        return;
      }

      if (newPassword !== confirmPassword) {
        setError("New passwords do not match.");
        return;
      }

      if (newPassword.length < 8) {
        setError("New password must be at least 8 characters.");
        return;
      }
    }

    try {
      setSaving(true);

      await api.put(`/users/${id}`, {
        username: username.trim(),
        email: email.trim(),
        roles: [role],
        enabled,
      });

      if (newPassword) {
        await api.put(`/users/${id}/password`, {
          currentPassword,
          newPassword,
        });
      }

      alert("User updated successfully!");
      navigate(`/users/${id}`);
    } catch (err) {
      console.error("User update error:", err.response || err);
      setError(
        err.response?.data?.message || "User could not be updated."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-user-main">
        <Topbar
          title="Edit User"
          subtitle="Administration / Users / Edit User"
        />

        <section className="edit-user-content">
          <div className="edit-user-top-actions">
            <div className="edit-user-heading">
              <div>
                <h1>Edit User</h1>
                <p>
                  Update account details, credentials and access permissions.
                </p>
              </div>

              <span className="edit-user-id">
                USR-{String(id).padStart(3, "0")}
              </span>
            </div>

            <Link to="/users" className="edit-user-back-button">
              <ArrowLeft size={16} />
              Back to Users
            </Link>
          </div>

          {loading ? (
            <p>Loading user information...</p>
          ) : (
            <>
              <div className="edit-user-profile">
                <div className="edit-user-avatar">
                  {username.charAt(0).toUpperCase() || "?"}
                </div>

                <div>
                  <h2>{username}</h2>
                  <p>{email}</p>
                  <span className="edit-user-status">
                    {enabled ? "Active Account" : "Inactive Account"}
                  </span>
                </div>
              </div>

              <form className="edit-user-form" onSubmit={handleSubmit}>
                <div className="edit-user-section">
                  <h2>Account Information</h2>
                  <p>Update the user's basic account information.</p>

                  <div className="edit-user-grid">
                    <div className="edit-user-field">
                      <label>Username *</label>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        minLength={3}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="edit-user-field">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        maxLength={150}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="edit-user-section">
                  <h2>Change Password</h2>
                  <p>
                    Leave these fields empty if you do not want to change
                    the password.
                  </p>

                  <div className="edit-user-grid">
                    <div className="edit-user-field">
                      <label>Current Password</label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Enter current password"
                      />
                    </div>

                    <div className="edit-user-field">
                      <label>New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        minLength={8}
                        maxLength={100}
                      />
                    </div>

                    <div className="edit-user-field">
                      <label>Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>
                </div>

                <div className="edit-user-section">
                  <h2>Role & Permissions</h2>
                  <p>Manage the user's system access level.</p>

                  <div className="edit-user-grid">
                    <div className="edit-user-field">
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

                    <div className="edit-user-field">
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

                  <div className="edit-user-role-info">
                    <strong>Current Role: {role || "None"}</strong>
                    <p>
                      Select one role to manage this user's system access.
                    </p>
                  </div>
                </div>

                {error && (
                  <p style={{ color: "#dc2626", marginTop: "12px" }}>
                    {error}
                  </p>
                )}

                <div className="edit-user-actions">
                  <Link to="/users" className="edit-user-cancel">
                    Cancel
                  </Link>

                  <button
                    type="submit"
                    className="edit-user-save"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default EditUser;