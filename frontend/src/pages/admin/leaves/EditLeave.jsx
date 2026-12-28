import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./LeaveForm.css";

const leaveTypes = [
  { value: "ANNUAL", label: "Annual Leave" },
  { value: "SICK", label: "Sick Leave" },
  { value: "MATERNITY", label: "Maternity Leave" },
  { value: "PATERNITY", label: "Paternity Leave" },
  { value: "UNPAID", label: "Unpaid Leave" },
  { value: "MARRIAGE", label: "Marriage Leave" },
  { value: "BEREAVEMENT", label: "Bereavement Leave" },
  { value: "OTHER", label: "Other" },
];

function EditLeave() {
  const { id } = useParams();
  const navigate = useNavigate();

  const goBack = () => navigate("/admin/leave-requests");

  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchLeaveRequest = async () => {
      setLoading(true);
      setError("");
      setNotFound(false);

      try {
        const response = await api.get(`/leave-requests/${id}`);
        const request = response.data;

        if (["APPROVED", "REJECTED"].includes(request.status)) {
          setError("Approved or rejected requests cannot be edited.");
          setForm(null);
          return;
        }

        setForm({
          leaveType: request.leaveType || "ANNUAL",
          startDate: request.startDate || "",
          endDate: request.endDate || "",
          reason: request.reason || "",
        });
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
              "Leave request could not be loaded."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLeaveRequest();
  }, [id]);

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.startDate ||
      !form.endDate ||
      form.endDate < form.startDate
    ) {
      setError("Please enter a valid leave date range.");
      return;
    }

    if (!form.reason.trim() || form.reason.trim().length > 500) {
      setError("Reason is required and cannot exceed 500 characters.");
      return;
    }

    const requestData = {
      leaveType: form.leaveType,
      startDate: form.startDate,
      endDate: form.endDate,
      reason: form.reason.trim(),
    };

    setSaving(true);

    try {
      await api.put(`/leave-requests/${id}`, requestData);
      goBack();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be updated."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="leave-form-page">
        <button
          type="button"
          className="leave-form-back"
          onClick={goBack}
        >
          ← Back to Leave Requests
        </button>
        <h2>Loading leave request...</h2>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="leave-form-page">
        <button
          type="button"
          className="leave-form-back"
          onClick={goBack}
        >
          ← Back to Leave Requests
        </button>
        <h2>Leave request not found.</h2>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="leave-form-page">
        <button
          type="button"
          className="leave-form-back"
          onClick={goBack}
        >
          ← Back to Leave Requests
        </button>
        {error && <p className="leave-form-error">{error}</p>}
      </div>
    );
  }

  return (
    <div className="leave-form-page">
      <button
        type="button"
        className="leave-form-back"
        onClick={goBack}
      >
        ← Back to Leave Requests
      </button>

      <div className="leave-form-header">
        <div>
          <h1>Edit Leave Request</h1>
          <p>Update the employee leave request information.</p>
        </div>
      </div>

      <form className="leave-form-card" onSubmit={handleSubmit}>
        <div className="leave-form-grid">
          <div className="leave-form-field">
            <label>Leave Type *</label>
            <select
              name="leaveType"
              value={form.leaveType}
              onChange={updateField}
              required
            >
              {leaveTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="leave-form-field">
            <label>Start Date *</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={updateField}
              required
            />
          </div>

          <div className="leave-form-field">
            <label>End Date *</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              min={form.startDate || undefined}
              onChange={updateField}
              required
            />
          </div>

          <div className="leave-form-field full">
            <label>Reason *</label>
            <textarea
              name="reason"
              value={form.reason}
              onChange={updateField}
              maxLength={500}
              required
            />
            <small>{form.reason.length}/500</small>
          </div>
        </div>

        {error && <p className="leave-form-error">{error}</p>}

        <div className="leave-form-actions">
          <button
            type="button"
            className="leave-form-btn cancel"
            onClick={goBack}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="leave-form-btn submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditLeave;