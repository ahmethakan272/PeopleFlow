import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Plus,
  Search,
  Check,
  CheckCheck,
  Trash2,
  Edit,
  Eye,
  AlertCircle,
  CalendarDays,
  Info,
  Megaphone,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Notifications.css";

const notificationTypes = [
  "LEAVE",
  "PAYROLL",
  "PERFORMANCE",
  "TRAINING",
  "EXPENSE",
  "SYSTEM",
  "GENERAL",
];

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

function Notifications() {
  const navigate = useNavigate();
  const { roles = [] } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [readFilter, setReadFilter] = useState("ALL");
  const [processing, setProcessing] = useState(false);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/notifications");
      setNotifications(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notifications could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const stats = useMemo(
    () => ({
      total: notifications.length,
      unread: notifications.filter((item) => !item.read).length,
      read: notifications.filter((item) => item.read).length,
    }),
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (item.title || "").toLowerCase().includes(search) ||
        (item.message || "").toLowerCase().includes(search) ||
        String(item.userId ?? "").includes(search);

      const matchesType =
        typeFilter === "ALL" || item.type === typeFilter;

      const matchesRead =
        readFilter === "ALL" ||
        (readFilter === "READ" && item.read) ||
        (readFilter === "UNREAD" && !item.read);

      return matchesSearch && matchesType && matchesRead;
    });
  }, [notifications, searchTerm, typeFilter, readFilter]);

  const markAsRead = async (id) => {
    try {
      setError("");

      await api.patch(`/notifications/${id}/read`);

      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, read: true, readAt: new Date().toISOString() }
            : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notification could not be marked as read."
      );
    }
  };

  const markAllAsRead = async () => {
    const unreadNotifications = notifications.filter(
      (item) => !item.read
    );

    if (unreadNotifications.length === 0) return;

    try {
      setProcessing(true);
      setError("");

      // Backend'de tüm listeyi okundu yapan bir endpoint yerine
      // her bildirim için mevcut PATCH endpoint'i kullanılıyor.
      const results = await Promise.allSettled(
        unreadNotifications.map((item) =>
          api.patch(`/notifications/${item.id}/read`)
        )
      );

      const failedCount = results.filter(
        (result) => result.status === "rejected"
      ).length;

      await fetchNotifications();

      if (failedCount > 0) {
        setError(
          `${failedCount} notification(s) could not be marked as read.`
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notifications could not be updated."
      );
    } finally {
      setProcessing(false);
    }
  };

  const deleteNotification = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this notification?"
      )
    ) {
      return;
    }

    try {
      setError("");
      await api.delete(`/notifications/${id}`);

      setNotifications((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notification could not be deleted."
      );
    }
  };

  const deleteAllNotifications = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete all notifications?"
      )
    ) {
      return;
    }

    try {
      setProcessing(true);
      setError("");

      await api.delete("/notifications");
      setNotifications([]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notifications could not be deleted."
      );
    } finally {
      setProcessing(false);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "LEAVE":
        return <CalendarDays size={20} />;
      case "PAYROLL":
        return <Info size={20} />;
      case "TRAINING":
        return <Megaphone size={20} />;
      case "PERFORMANCE":
        return <AlertCircle size={20} />;
      case "EXPENSE":
        return <Info size={20} />;
      case "SYSTEM":
      case "GENERAL":
      default:
        return <Bell size={20} />;
    }
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <h1>Notifications</h1>
          <p>Manage and keep track of system notifications.</p>
        </div>

        {canManage && (
          <button
            className="notification-primary-btn"
            onClick={() => navigate("/admin/notifications/create")}
          >
            <Plus size={18} />
            Create Notification
          </button>
        )}
      </div>

      {error && (
        <p className="notification-error">
          {error}
        </p>
      )}

      <div className="notification-stats">
        <div className="notification-stat-card">
          <div className="notification-stat-icon total">
            <Bell size={21} />
          </div>
          <div>
            <span>Total Notifications</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="notification-stat-icon unread">
            <AlertCircle size={21} />
          </div>
          <div>
            <span>Unread</span>
            <h3>{stats.unread}</h3>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="notification-stat-icon read">
            <CheckCheck size={21} />
          </div>
          <div>
            <span>Read</span>
            <h3>{stats.read}</h3>
          </div>
        </div>
      </div>

      <div className="notifications-toolbar">
        <div className="notification-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by title, message or user ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="ALL">All Types</option>
          {notificationTypes.map((type) => (
            <option key={type} value={type}>
              {typeLabels[type]}
            </option>
          ))}
        </select>

        <select
          value={readFilter}
          onChange={(e) => setReadFilter(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="UNREAD">Unread</option>
          <option value="READ">Read</option>
        </select>

        <button
          className="notification-secondary-btn"
          onClick={markAllAsRead}
          disabled={stats.unread === 0 || processing}
        >
          <CheckCheck size={16} />
          {processing ? "Updating..." : "Mark all as read"}
        </button>

        {isAdmin && (
          <button
            className="notification-delete-all-btn"
            onClick={deleteAllNotifications}
            disabled={notifications.length === 0 || processing}
          >
            <Trash2 size={16} />
            Delete all
          </button>
        )}
      </div>

      <div className="notifications-list">
        <div className="notifications-list-header">
          <h2>All Notifications</h2>
          <span>{filteredNotifications.length} notifications</span>
        </div>

        {loading ? (
          <div className="notifications-empty">
            <p>Loading notifications...</p>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="notifications-empty">
            <Bell size={35} />
            <h3>No notifications found</h3>
            <p>Try changing your search or filter settings.</p>
          </div>
        ) : (
          filteredNotifications.map((item) => (
            <div
              className={`notification-item ${
                !item.read ? "unread-item" : ""
              }`}
              key={item.id}
            >
              <div
                className={`notification-type-icon ${
                  (item.type || "GENERAL").toLowerCase()
                }`}
              >
                {getTypeIcon(item.type)}
              </div>

              <div className="notification-item-content">
                <div className="notification-item-title">
                  <h3>{item.title}</h3>
                  {!item.read && <span className="unread-dot" />}
                </div>

                <p>{item.message}</p>

                <div className="notification-meta">
                  <span
                    className={`notification-type-badge ${
                      (item.type || "GENERAL").toLowerCase()
                    }`}
                  >
                    {typeLabels[item.type] || item.type}
                  </span>

                  <span>User ID: {item.userId ?? "-"}</span>
                  <span>{formatDate(item.createdAt)}</span>
                </div>
              </div>

              <div className="notification-item-actions">
                <button
                  title="View details"
                  onClick={() =>
                    navigate(`/admin/notifications/${item.id}`)
                  }
                >
                  <Eye size={17} />
                </button>

                {!item.read && (
                  <button
                    title="Mark as read"
                    onClick={() => markAsRead(item.id)}
                  >
                    <Check size={17} />
                  </button>
                )}

                {canManage && (
                  <button
                    title="Edit notification"
                    onClick={() =>
                      navigate(
                        `/admin/notifications/${item.id}/edit`
                      )
                    }
                  >
                    <Edit size={17} />
                  </button>
                )}

                {canManage && (
                  <button
                    className="notification-action-delete"
                    title="Delete notification"
                    onClick={() => deleteNotification(item.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;
