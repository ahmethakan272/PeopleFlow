import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import api from "../../../api/axios";
import "./CreateLeaveRequest.css";

function CreateLeaveRequest() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    leaveType: "ANNUAL",
    startDate: "",
    endDate: "",
    days: "",
    reason: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return "";

    const startDate = new Date(`${start}T00:00:00`);
    const endDate = new Date(`${end}T00:00:00`);

    const difference = Math.round(
      (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    return difference >= 0 ? difference + 1 : "";
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      updated.days = calculateDays(
        updated.startDate,
        updated.endDate
      );

      return updated;
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.startDate ||
      !formData.endDate ||
      !formData.reason.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      setError("End date cannot be before start date.");
      return;
    }

    if (formData.reason.trim().length > 500) {
      setError("Reason cannot exceed 500 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const employeeResponse = await api.get("/employees/me");
      const employeeId = employeeResponse.data.id;

      await api.post("/leave-requests", {
        leaveType: formData.leaveType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason.trim(),
        employeeId,
      });

      navigate("/employee/my-leave-requests");
    } catch (err) {
      console.error("Leave request could not be created:", err);
      setError(
        err.response?.data?.message ||
          "Leave request could not be submitted."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-employee-leave-page">
      <div className="create-employee-leave-header">
        <div>
          <h1>New Leave Request</h1>
          <p>Fill out the form to submit your leave request.</p>
        </div>

        <button
          type="button"
          className="employee-leave-back-btn"
          onClick={() => navigate("/employee/my-leave-requests")}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <form
        className="create-employee-leave-card"
        onSubmit={handleSubmit}
      >
        <h3>Leave Information</h3>

        <div className="employee-leave-form-grid">
          <div className="employee-leave-form-group">
            <label>Leave Type *</label>
            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              required
            >
              <option value="ANNUAL">Annual Leave</option>
              <option value="SICK">Sick Leave</option>
              <option value="MATERNITY">Maternity Leave</option>
              <option value="PATERNITY">Paternity Leave</option>
              <option value="UNPAID">Unpaid Leave</option>
              <option value="MARRIAGE">Marriage Leave</option>
              <option value="BEREAVEMENT">Bereavement Leave</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div className="employee-leave-form-group">
            <label>Number of Days</label>
            <input
              type="number"
              value={formData.days}
              readOnly
              placeholder="Automatically calculated"
            />
          </div>

          <div className="employee-leave-form-group">
            <label>Start Date *</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleDateChange}
              required
            />
          </div>

          <div className="employee-leave-form-group">
            <label>End Date *</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              min={formData.startDate || undefined}
              onChange={handleDateChange}
              required
            />
          </div>

          <div className="employee-leave-form-group full-width">
            <label>Reason for Leave *</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Explain the reason for your leave..."
              rows="5"
              maxLength={500}
              required
            />
          </div>
        </div>

        {error && (
          <p className="employee-leave-form-error">{error}</p>
        )}

        <div className="employee-leave-form-actions">
          <button
            type="button"
            className="employee-leave-cancel-btn"
            onClick={() => navigate("/employee/my-leave-requests")}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="employee-leave-submit-btn"
            disabled={loading}
          >
            <Send size={16} />
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateLeaveRequest;
