import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Bell } from "lucide-react";
import api from "../../../api/axios";
import "./NotificationForm.css";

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

function CreateNotification() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    message: "",
    type: "GENERAL",
    userId: "",
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");
        setUsers(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Users could not be loaded."
        );
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.userId) {
      setError("Please select a recipient.");
      return;
    }

    try {
      setSubmitting(true);

      await api.post("/notifications", {
        title: form.title.trim(),
        message: form.message.trim(),
        type: form.type,
        userId: Number(form.userId),
      });

      navigate("/admin/notifications");
    } catch (err) {
      setError(
        err.response?.data?.message || "Notification could not be created."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="notification-form-page">
      <div className="notification-form-header">
        <button
          type="button"
          className="notification-back-btn"
          onClick={() => navigate("/admin/notifications")}
        >
          <ArrowLeft size={17} /> Back to Notifications
        </button>

        <h1>Create Notification</h1>
        <p>Create and send a new system notification.</p>
      </div>

      <form className="notification-form-card" onSubmit={handleSubmit}>
        <div className="notification-form-card-heading">
          <Bell size={21} />
          <div>
            <h2>Notification Information</h2>
            <p>Enter the notification details below.</p>
          </div>
        </div>

        {error && <p className="notification-error">{error}</p>}

        <div className="notification-form-grid">
          <label className="notification-form-full">
            Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter notification title"
              maxLength={150}
              required
            />
          </label>

          <label className="notification-form-full">
            Message *
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your notification message..."
              maxLength={1000}
              required
            />
          </label>

          <label>
            Notification Type *
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              {notificationTypes.map((type) => (
                <option key={type} value={type}>
                  {typeLabels[type]}
                </option>
              ))}
            </select>
          </label>

          <label>
            Recipient *
            <select
              name="userId"
              value={form.userId}
              onChange={handleChange}
              required
              disabled={loadingUsers}
            >
              <option value="">
                {loadingUsers ? "Loading users..." : "Select a user"}
              </option>

              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.username || user.email || `User #${user.id}`}
                  {user.email ? ` (${user.email})` : ""}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="notification-form-actions">
          <button
            type="button"
            className="notification-form-cancel"
            onClick={() => navigate("/admin/notifications")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="notification-form-submit"
            disabled={submitting || loadingUsers}
          >
            {submitting ? "Creating..." : "Create Notification"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateNotification;
