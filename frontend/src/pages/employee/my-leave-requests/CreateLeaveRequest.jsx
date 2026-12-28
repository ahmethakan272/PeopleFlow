import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { addLeaveRequest } from "./leaveRequestsData";
import "./CreateLeaveRequest.css";

function CreateLeaveRequest() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    leaveType: "Annual Leave",
    startDate: "",
    endDate: "",
    days: "",
    reason: "",
  });

  const [error, setError] = useState("");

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.startDate || !formData.endDate || !formData.reason.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      setError("End date cannot be before start date.");
      return;
    }

    addLeaveRequest({
      ...formData,
      days: Number(formData.days),
    });

    navigate("/employee/my-leave-requests");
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

      <form className="create-employee-leave-card" onSubmit={handleSubmit}>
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
              <option value="Annual Leave">Annual Leave</option>
              <option value="Sick Leave">Sick Leave</option>
              <option value="Unpaid Leave">Unpaid Leave</option>
              <option value="Personal Leave">Personal Leave</option>
              <option value="Maternity Leave">Maternity Leave</option>
              <option value="Paternity Leave">Paternity Leave</option>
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
              required
            />
          </div>
        </div>

        {error && <p className="employee-leave-form-error">{error}</p>}

        <div className="employee-leave-form-actions">
          <button
            type="button"
            className="employee-leave-cancel-btn"
            onClick={() => navigate("/employee/my-leave-requests")}
          >
            Cancel
          </button>

          <button type="submit" className="employee-leave-submit-btn">
            <Send size={16} />
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateLeaveRequest;