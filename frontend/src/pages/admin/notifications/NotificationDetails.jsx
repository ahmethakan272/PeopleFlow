import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Bell, Check, Pencil } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./NotificationDetails.css";

const typeLabels = {
  LEAVE: "Leave",
  PAYROLL: "Payroll",
  PERFORMANCE: "Performance",
  TRAINING: "Training",
  EXPENSE: "Expense",
  SYSTEM: "System",
  GENERAL: "General",
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function NotificationDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { roles = [] } = useAuth();

  const canManage = roles.includes("ADMIN") || roles.includes("HR");

  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotification = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/notifications/${id}`);
        setNotification(response.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
              "Notification could not be loaded."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotification();
  }, [id]);

  const markAsRead = async () => {
    try {
      setMarkingRead(true);
      setError("");

      await api.patch(`/notifications/${id}/read`);

      setNotification((prev) => ({
        ...prev,
        read: true,
        readAt: new Date().toISOString(),
      }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notification could not be marked as read."
      );
    } finally {
      setMarkingRead(false);
    }
  };

  if (loading) {
    return (
      <div className="notification-details-page">
        <p>Loading notification...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="notification-details-page">
        <h2>Notification not found.</h2>
        <button onClick={() => navigate("/admin/notifications")}>
          Back to Notifications
        </button>
      </div>
    );
  }

  if (!notification) {
    return (
      <div className="notification-details-page">
        <p>{error || "Notification could not be displayed."}</p>
        <button onClick={() => navigate("/admin/notifications")}>
          Back to Notifications
        </button>
      </div>
    );
  }

  const typeLabel = typeLabels[notification.type] || notification.type;

  return (
    <div className="notification-details-page">
      <div className="notification-details-header">
        <button
          className="notification-details-back"
          onClick={() => navigate("/admin/notifications")}
        >
          <ArrowLeft size={17} /> Back to Notifications
        </button>

        <div className="notification-details-title-row">
          <div>
            <h1>Notification Details</h1>
            <p>View notification information.</p>
          </div>

          {canManage && (
            <button
              className="notification-details-edit"
              onClick={() => navigate(`/admin/notifications/${id}/edit`)}
            >
              <Pencil size={16} /> Edit Notification
            </button>
          )}
        </div>
      </div>

      <div className="notification-details-card">
        <div className="notification-details-card-heading">
          <div className="notification-details-icon">
            <Bell size={23} />
          </div>

          <div>
            <span
              className={`notification-details-type ${(notification.type || "general").toLowerCase()}`}
            >
              {typeLabel}
            </span>
            <h2>{notification.title}</h2>
          </div>
        </div>

        <div className="notification-details-message">
          <span>Message</span>
          <p>{notification.message}</p>
        </div>

        <div className="notification-details-grid">
          <div>
            <span>Recipient User ID</span>
            <strong>{notification.userId ?? "-"}</strong>
          </div>

          <div>
            <span>Created At</span>
            <strong>{formatDate(notification.createdAt)}</strong>
          </div>

          <div>
            <span>Notification Type</span>
            <strong>{typeLabel}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong className={notification.read ? "read" : "unread"}>
              {notification.read ? "Read" : "Unread"}
            </strong>
          </div>

          {notification.readAt && (
            <div>
              <span>Read At</span>
              <strong>{formatDate(notification.readAt)}</strong>
            </div>
          )}
        </div>

        {error && <p className="notification-error">{error}</p>}

        {!notification.read && (
          <div className="notification-details-actions">
            <button onClick={markAsRead} disabled={markingRead}>
              <Check size={17} />
              {markingRead ? "Updating..." : "Mark as Read"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationDetails;
