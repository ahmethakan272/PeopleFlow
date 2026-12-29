import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./CreateLeave.css";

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

function CreateLeave() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const [form, setForm] = useState({
    leaveType: "ANNUAL",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/employees/me");
        setEmployee(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Your employee information could not be loaded."
        );
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, []);

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!employee?.id) {
      setError("Employee information could not be found.");
      return;
    }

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
      employeeId: Number(employee.id),
      leaveType: form.leaveType,
      startDate: form.startDate,
      endDate: form.endDate,
      reason: form.reason.trim(),
    };

    setSaving(true);

    try {
      await api.post("/leave-requests", requestData);
      navigate("/manager/leave-requests");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be created."
      );
    } finally {
      setSaving(false);
    }
  };

  const employeeName = employee
    ? [employee.firstName, employee.lastName].filter(Boolean).join(" ")
    : "";

  return (
    <div className="create-leave-page">
      <button
        type="button"
        className="create-leave-back"
        onClick={() => navigate("/manager/leave-requests")}
      >
        ← Back to Leave Requests
      </button>

      <div className="create-leave-header">
        <div>
          <h1>Create Leave Request</h1>
          <p>Create your own leave request.</p>
        </div>
      </div>

      <form className="create-leave-card" onSubmit={handleSubmit}>
        <div className="create-leave-grid">
          <div className="create-leave-field">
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

          <div className="create-leave-field employee-info-field">
            <label>Employee</label>
            <div className="create-leave-employee-info">
              {loadingProfile ? (
                <span>Loading employee...</span>
              ) : employee ? (
                <>
                  <strong>{employeeName || "Name not available"}</strong>
                  <span>Employee ID: {employee.id}</span>
                </>
              ) : (
                <span>Employee information unavailable</span>
              )}
            </div>
          </div>

          <div className="create-leave-field">
            <label>Start Date *</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={updateField}
              required
            />
          </div>

          <div className="create-leave-field">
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

          <div className="create-leave-field full">
            <label>Reason *</label>
            <textarea
              name="reason"
              value={form.reason}
              onChange={updateField}
              placeholder="Enter the reason for your leave request..."
              maxLength={500}
              required
            />
            <small>{form.reason.length}/500</small>
          </div>
        </div>

        {error && <p className="create-leave-error">{error}</p>}

        <div className="create-leave-actions">
          <button
            type="button"
            className="create-leave-btn cancel"
            onClick={() => navigate("/manager/leave-requests")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="create-leave-btn submit"
            disabled={saving || loadingProfile || !employee?.id}
          >
            {saving ? "Creating..." : "Create Request"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateLeave;
