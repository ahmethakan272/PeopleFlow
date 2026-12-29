
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  Activity,
} from "lucide-react";

import api from "../../../api/axios";
import "./UserDetails.css";

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/users/${id}`);
        const fetchedUser = response.data;

        if (fetchedUser.roles?.includes("ADMIN")) {
          navigate("/admin/users", { replace: true });
          return;
        }

        setUser(fetchedUser);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("User not found.");
        } else {
          setError(
            err.response?.data?.message ||
              "User information could not be loaded."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, navigate]);

  const roleLabels = {
    ADMIN: "Administrator",
    HR: "Human Resources",
    MANAGER: "Manager",
    EMPLOYEE: "Employee",
  };

  if (loading) {
    return (
      <div className="user-details-page">
        <p>Loading user details...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="user-details-page">
        <div className="user-details-not-found">
          <h2>{error || "User not found"}</h2>
          <button
            type="button"
            onClick={() => navigate("/admin/users")}
          >
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  const userRoles = user.roles || [];
  const status = user.enabled ? "Active" : "Inactive";

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="user-details-page">
      <div className="user-details-header">
        <div>
          <button
            type="button"
            className="user-details-back"
            onClick={() => navigate("/admin/users")}
          >
            <ArrowLeft size={18} />
            Back to Users
          </button>

          <h1>User Details</h1>
          <p>View account information and user details.</p>
        </div>

        {!userRoles.includes("ADMIN") && (
          <button
            type="button"
            className="user-details-edit"
            onClick={() => navigate(`/admin/users/${user.id}/edit`)}
          >
            <Edit size={17} />
            Edit User
          </button>
        )}
      </div>

      <div className="user-details-card">
        <div className="user-details-profile">
          <div className="user-details-avatar">
            <User size={32} />
          </div>

          <div>
            <h2>{user.username}</h2>

            <span
              className={`user-details-status ${
                user.enabled ? "active" : "inactive"
              }`}
            >
              {status}
            </span>
          </div>
        </div>

        <div className="user-details-divider" />

        <div className="user-details-grid">
          <div className="user-details-item">
            <span>
              <Mail size={17} /> Email Address
            </span>
            <strong>{user.email || "Not available"}</strong>
          </div>

          <div className="user-details-item">
            <span>
              <ShieldCheck size={17} /> Role
            </span>
            <strong>
              {userRoles.length > 0
                ? userRoles.map((role) => roleLabels[role] || role).join(", ")
                : "Not assigned"}
            </strong>
          </div>

          <div className="user-details-item">
            <span>
              <CalendarDays size={17} /> Created Date
            </span>
            <strong>{formatDate(user.createdAt)}</strong>
          </div>

          <div className="user-details-item">
            <span>
              <Activity size={17} /> Account Status
            </span>
            <strong>{status}</strong>
          </div>

          <div className="user-details-item">
            <span>
              <CalendarDays size={17} /> Last Updated
            </span>
            <strong>{formatDate(user.updatedAt)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
