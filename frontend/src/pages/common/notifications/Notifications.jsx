import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  BookOpen,
  Wallet,
  Clock,
  Star,
  FileText,
  Check,
  Trash2,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";

import "./Notifications.css";

function Notifications() {
  const navigate = useNavigate();
  const { roles = [], loading: authLoading } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const role = roles[0] || "";
  const canDelete = role === "ADMIN" || role === "HR";

  // Giriş yapan kullanıcının gerçek ID bilgisini al.
  useEffect(() => {
    if (authLoading) return;

    const fetchUserId = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/employees/me");

        if (!response.data.userId) {
          throw new Error("User ID could not be found.");
        }

        setUserId(response.data.userId);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "User information could not be loaded."
        );
        setLoading(false);
      }
    };

    fetchUserId();
  }, [authLoading]);

  // Kullanıcının bildirimlerini backend'den getir.
  useEffect(() => {
    if (!userId) return;

    const fetchNotifications = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/notifications/user/${userId}`
        );

        setNotifications(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Notifications could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [userId]);

  // Tek bildirimi okundu yap.
  const handleMarkAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);

      setNotifications((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, read: true } : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notification could not be marked as read."
      );
    }
  };

  // Tüm bildirimleri okundu yap.
  const handleMarkAllAsRead = async () => {
    if (!userId) return;

    try {
      await api.patch(
        `/notifications/user/${userId}/read-all`
      );

      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          read: true,
        }))
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notifications could not be marked as read."
      );
    }
  };

  // Bildirimi sil.
  const handleDelete = async (id) => {
    if (!canDelete) return;

    try {
      await api.delete(`/notifications/${id}`);

      setNotifications((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notification could not be deleted."
      );
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const filteredNotifications = notifications.filter((item) => {
    if (filter === "Unread") return !item.read;
    if (filter === "Read") return item.read;
    return true;
  });

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString();
  };

  const getTypeIcon = (type) => {
    const icons = {
      LEAVE: CalendarDays,
      TRAINING: BookOpen,
      PAYROLL: Wallet,
      GENERAL: Bell,
      ATTENDANCE: Clock,
      PERFORMANCE: Star,
    };

    return icons[type] || FileText;
  };

  if (authLoading || loading) {
    return (
      <div className="notifications-page">
        <p>Loading notifications...</p>
      </div>
    );
  }

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div className="notifications-heading">
          <button
            type="button"
            className="notifications-back-btn"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div>
            <h1>Notifications</h1>
            <p>You have {unreadCount} unread notifications.</p>
          </div>
        </div>

        <button
          type="button"
          className="mark-all-btn"
          onClick={handleMarkAllAsRead}
          disabled={unreadCount === 0}
        >
          <Check size={17} />
          Mark All as Read
        </button>
      </div>

      {error && <p className="notification-error">{error}</p>}

      <div className="notifications-toolbar">
        <div className="notification-filters">
          {["All", "Unread", "Read"].map((item) => (
            <button
              type="button"
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <span className="notification-count">
          {filteredNotifications.length} notifications
        </span>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => {
            const TypeIcon = getTypeIcon(notification.type);

            return (
              <div
                key={notification.id}
                className={`notification-card ${
                  notification.read ? "read" : "unread"
                }`}
              >
                <div className="notification-icon">
                  <TypeIcon size={22} strokeWidth={1.8} />
                </div>

                <div className="notification-content">
                  <div className="notification-title-row">
                    <h3>{notification.title}</h3>

                    {!notification.read && (
                      <span className="unread-indicator">
                        New
                      </span>
                    )}
                  </div>

                  <p>{notification.message}</p>

                  <span className="notification-date">
                    {formatDate(notification.createdAt)}
                  </span>
                </div>

                <div className="notification-actions">
                  {!notification.read && (
                    <button
                      type="button"
                      className="notification-read-btn"
                      onClick={() =>
                        handleMarkAsRead(notification.id)
                      }
                    >
                      <Check size={15} />
                      Mark as Read
                    </button>
                  )}

                  {canDelete && (
                    <button
                      type="button"
                      className="notification-delete-btn"
                      onClick={() =>
                        handleDelete(notification.id)
                      }
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="notifications-empty">
            <Bell size={38} />
            <h3>No notifications found</h3>
            <p>There are no notifications in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;