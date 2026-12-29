
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../../../api/axios";
import "./AttendanceForm.css";

function CreateAttendance() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    employeeId: "",
    workDate: new Date().toISOString().slice(0, 10),
    checkIn: "",
    checkOut: "",
    breakDurationMinutes: 0,
    overtimeMinutes: 0,
    totalWorkMinutes: 0,
    status: "PRESENT",
    description: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get("/employees");
        setEmployees(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee list could not be loaded."
        );
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.employeeId) {
      setError("Please select an employee.");
      return;
    }

    if (form.checkIn && form.checkOut) {
      if (form.checkOut <= form.checkIn) {
        setError("Check-out time must be later than check-in time.");
        return;
      }
    }

    const checkIn = form.checkIn
      ? `${form.workDate}T${form.checkIn}:00`
      : null;

    const checkOut = form.checkOut
      ? `${form.workDate}T${form.checkOut}:00`
      : null;

    let totalWorkMinutes = Number(form.totalWorkMinutes);

    if (form.checkIn && form.checkOut) {
      const [inHour, inMinute] = form.checkIn.split(":").map(Number);
      const [outHour, outMinute] = form.checkOut.split(":").map(Number);

      const workedMinutes =
        outHour * 60 +
        outMinute -
        (inHour * 60 + inMinute) -
        Number(form.breakDurationMinutes);

      if (workedMinutes < 0) {
        setError("Break duration cannot exceed working time.");
        return;
      }

      totalWorkMinutes = workedMinutes;
    }

    const payload = {
      employeeId: Number(form.employeeId),
      workDate: form.workDate,
      checkIn,
      checkOut,
      breakDurationMinutes: Number(form.breakDurationMinutes),
      overtimeMinutes: Number(form.overtimeMinutes),
      totalWorkMinutes,
      status: form.status,
      description: form.description.trim() || null,
    };

    try {
      setSubmitting(true);

      await api.post("/attendances", payload);

      navigate("/admin/attendances");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Attendance record could not be created."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="attendance-form-page">
      <div className="attendance-form-header">
        <div>
          <h1>Add Attendance</h1>
          <p>Create a new employee attendance record.</p>
        </div>

        <button
          type="button"
          className="attendance-form-btn cancel"
          onClick={() => navigate("/admin/attendances")}
        >
          <ArrowLeft size={15} /> Back
        </button>
      </div>

      <div className="attendance-form-card">
        <h2>Attendance Information</h2>

        <form onSubmit={handleSubmit}>
          <div className="attendance-form-grid">
            <div className="attendance-form-group full">
              <label>Employee</label>
              <select
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
                required
                disabled={loadingEmployees}
              >
                <option value="">
                  {loadingEmployees
                    ? "Loading employees..."
                    : "Select employee"}
                </option>

                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.firstName} {employee.lastName} (
                    {employee.employeeNumber})
                  </option>
                ))}
              </select>
            </div>

            <div className="attendance-form-group">
              <label>Work Date</label>
              <input
                type="date"
                name="workDate"
                value={form.workDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="attendance-form-group">
              <label>Attendance Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >
                <option value="PRESENT">Present</option>
                <option value="LATE">Late</option>
                <option value="ABSENT">Absent</option>
                <option value="HALF_DAY">Half Day</option>
              </select>
            </div>

            <div className="attendance-form-group">
              <label>Check In</label>
              <input
                type="time"
                name="checkIn"
                value={form.checkIn}
                onChange={handleChange}
              />
            </div>

            <div className="attendance-form-group">
              <label>Check Out</label>
              <input
                type="time"
                name="checkOut"
                value={form.checkOut}
                onChange={handleChange}
              />
            </div>

            <div className="attendance-form-group">
              <label>Break Duration (Minutes)</label>
              <input
                type="number"
                name="breakDurationMinutes"
                min="0"
                value={form.breakDurationMinutes}
                onChange={handleChange}
              />
            </div>

            <div className="attendance-form-group">
              <label>Overtime (Minutes)</label>
              <input
                type="number"
                name="overtimeMinutes"
                min="0"
                value={form.overtimeMinutes}
                onChange={handleChange}
              />
            </div>

            <div className="attendance-form-group">
              <label>Total Work Minutes</label>
              <input
                type="number"
                name="totalWorkMinutes"
                min="0"
                value={form.totalWorkMinutes}
                onChange={handleChange}
                disabled={Boolean(form.checkIn && form.checkOut)}
              />
            </div>

            <div className="attendance-form-group full">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter additional information..."
                rows="3"
              />
            </div>
          </div>

          {error && <p className="attendance-form-error">{error}</p>}

          <div className="attendance-form-actions">
            <button
              type="button"
              className="attendance-form-btn cancel"
              onClick={() => navigate("/admin/attendances")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="attendance-form-btn submit"
              disabled={submitting || loadingEmployees}
            >
              {submitting ? "Creating..." : "Create Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateAttendance;
