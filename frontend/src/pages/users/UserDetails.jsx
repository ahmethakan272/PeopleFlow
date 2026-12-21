
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import "./UserDetails.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import api from "../../api/axios";

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/users/${id}`);
        setUser(response.data);
      } catch (err) {
        console.error("User details could not be loaded:", err);
        setError("User information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete user "${user.username}"?`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      await api.delete(`/users/${id}`);
      alert("User deleted successfully!");
      navigate("/users");
    } catch (err) {
      console.error("User deletion error:", err);
      alert(
        err.response?.data?.message || "User could not be deleted."
      );
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const roles = user?.roles || [];
  const status = user?.enabled ? "Active" : "Inactive";

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="user-details-main">
        <Topbar
          title="User Details"
          subtitle="Administration / Users / User Details"
        />

        <section className="user-details-content">
          <div className="user-details-top-actions">
            <div className="user-details-heading">
              <div>
                <h1>User Details</h1>
                <p>View account information and access permissions.</p>
              </div>
            </div>

            <div className="user-details-header-buttons">
              <Link to="/users" className="user-details-back-button">
                <ArrowLeft size={16} />
                Back to Users
              </Link>

              <Link
                to={`/users/${id}/edit`}
                className="user-details-edit-button"
              >
                <Pencil size={16} />
                Edit User
              </Link>
            </div>
          </div>

          {loading ? (
            <p>Loading user information...</p>
          ) : error ? (
            <p>{error}</p>
          ) : user ? (
            <>
              <div className="user-profile-card">
                <div className="user-profile-avatar">
                  {(user.username || "?").charAt(0).toUpperCase()}
                </div>

                <div className="user-profile-info">
                  <h2>{user.username}</h2>
                  <p>{user.email}</p>

                  <div className="user-profile-tags">
                    {roles.map((role) => (
                      <span
                        key={role}
                        className={`detail-role ${role.toLowerCase()}`}
                      >
                        {role}
                      </span>
                    ))}

                    <span className={`detail-status ${status.toLowerCase()}`}>
                      {status} Account
                    </span>
                  </div>
                </div>

                <div className="user-profile-id">
                  <span>User ID</span>
                  <strong>
                    USR-{String(user.id).padStart(3, "0")}
                  </strong>
                </div>
              </div>

              <div className="user-details-grid">
                <div className="user-detail-panel">
                  <h3>Account Information</h3>

                  <div className="user-detail-row">
                    <span>Username</span>
                    <strong>{user.username}</strong>
                  </div>

                  <div className="user-detail-row">
                    <span>Email Address</span>
                    <strong>{user.email}</strong>
                  </div>

                  <div className="user-detail-row">
                    <span>User ID</span>
                    <strong>{user.id}</strong>
                  </div>

                  <div className="user-detail-row">
                    <span>Created Date</span>
                    <strong>{formatDate(user.createdAt)}</strong>
                  </div>

                  <div className="user-detail-row">
                    <span>Last Updated</span>
                    <strong>{formatDate(user.updatedAt)}</strong>
                  </div>
                </div>

                <div className="user-detail-panel">
                  <h3>Role & Permissions</h3>

                  {roles.map((role) => (
                    <div className="permission-summary" key={role}>
                      <span className="permission-icon">✓</span>
                      <div>
                        <strong>{role} Role</strong>
                        <p>Assigned account role.</p>
                      </div>
                    </div>
                  ))}

                  <div className="permission-list">
                    <div>
                      <span>Manage users</span>
                      <strong className={roles.includes("ADMIN") ? "" : "denied"}>
                        {roles.includes("ADMIN") ? "Allowed" : "Denied"}
                      </strong>
                    </div>

                    <div>
                      <span>Manage departments</span>
                      <strong
                        className={
                          roles.some((role) => ["ADMIN", "HR"].includes(role))
                            ? ""
                            : "denied"
                        }
                      >
                        {roles.some((role) => ["ADMIN", "HR"].includes(role))
                          ? "Allowed"
                          : "Denied"}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="user-detail-panel">
                  <h3>Account Security</h3>

                  <div className="user-detail-row">
                    <span>Account Status</span>
                    <strong className={user.enabled ? "security-active" : "denied"}>
                      {status}
                    </strong>
                  </div>

                  <div className="user-detail-row">
                    <span>Email Verification</span>
                    <strong>Not available</strong>
                  </div>

                  <div className="user-detail-row">
                    <span>Two-Factor Authentication</span>
                    <strong>Not available</strong>
                  </div>
                </div>

                <div className="user-detail-panel">
                  <h3>Account Activity</h3>

                  <div className="user-detail-row">
                    <span>Account Created</span>
                    <strong>{formatDate(user.createdAt)}</strong>
                  </div>

                  <div className="user-detail-row">
                    <span>Last Updated</span>
                    <strong>{formatDate(user.updatedAt)}</strong>
                  </div>
                </div>
              </div>

              <div className="user-details-actions">
                <button
                  type="button"
                  className="delete-user-button"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  <Trash2 size={17} />
                  {deleting ? "Deleting..." : "Delete User"}
                </button>
              </div>
            </>
          ) : null}
        </section>
      </main>
    </div>
  );
}

export default UserDetails;
