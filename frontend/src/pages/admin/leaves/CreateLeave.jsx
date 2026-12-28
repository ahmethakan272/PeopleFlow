import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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

function CreateLeave() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [form, setForm] = useState({
    employeeId: "",
    leaveType: "ANNUAL",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get("/employees");
        setEmployees(response.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee list could not be loaded."
        );
      } finally {
        setEmployeesLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.employeeId) {
      setError("Please select an employee.");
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
      employeeId: Number(form.employeeId),
      leaveType: form.leaveType,
      startDate: form.startDate,
      endDate: form.endDate,
      reason: form.reason.trim(),
    };

    setSaving(true);

    try {
      await api.post("/leave-requests", requestData);
      navigate("/admin/leave-requests");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be created."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="leave-form-page">
      <button
        type="button"
        className="leave-form-back"
        onClick={() => navigate("/admin/leave-requests")}
      >
        ← Back to Leave Requests
      </button>

      <div className="leave-form-header">
        <div>
          <h1>Create Leave Request</h1>
          <p>Add a new employee leave request.</p>
        </div>
      </div>

      <form className="leave-form-card" onSubmit={handleSubmit}>
        <div className="leave-form-grid">
          <div className="leave-form-field">
            <label>Employee *</label>
            <select
              name="employeeId"
              value={form.employeeId}
              onChange={updateField}
              required
              disabled={employeesLoading}
            >
              <option value="">
                {employeesLoading ? "Loading employees..." : "Select employee"}
              </option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.firstName} {employee.lastName} ({employee.employeeNumber})
                </option>
              ))}
            </select>
          </div>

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
              placeholder="Enter the reason for this leave request..."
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
            onClick={() => navigate("/admin/leave-requests")}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="leave-form-btn submit"
            disabled={saving || employeesLoading}
          >
            {saving ? "Creating..." : "Create Request"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateLeave;