import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

function EditNotification() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    title: "",
    message: "",
    type: "GENERAL",
    userId: "",
    read: false,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotification = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/notifications/${id}`);
        const notification = response.data;

        setForm({
          title: notification.title || "",
          message: notification.message || "",
          type: notification.type || "GENERAL",
          userId: notification.userId ?? "",
          read: notification.read ?? false,
        });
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.userId) {
      setError("Notification recipient information is missing.");
      return;
    }

    try {
      setSubmitting(true);

      await api.put(`/notifications/${id}`, {
        title: form.title.trim(),
        message: form.message.trim(),
        type: form.type,
        userId: Number(form.userId),
        read: form.read,
      });

      navigate(`/admin/notifications/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Notification could not be updated."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="notification-form-page">
        <p>Loading notification...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="notification-form-page">
        <h2>Notification not found.</h2>
        <button
          className="notification-form-submit"
          onClick={() => navigate("/admin/notifications")}
        >
          Back to Notifications
        </button>
      </div>
    );
  }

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

        <h1>Edit Notification</h1>
        <p>Update the notification information.</p>
      </div>

      <form className="notification-form-card" onSubmit={handleSubmit}>
        <div className="notification-form-card-heading">
          <Bell size={21} />
          <div>
            <h2>Notification Information</h2>
            <p>Update the fields below.</p>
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
            Recipient User ID
            <input
              value={form.userId}
              readOnly
              disabled
            />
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
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditNotification;
