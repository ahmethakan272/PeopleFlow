
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getAttendanceById,
  getAttendances,
  updateAttendance,
} from "./attendanceData";
import "./AttendanceForm.css";

function EditAttendance() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const attendance = getAttendanceById(id);

    if (attendance) {
      setForm({ ...attendance });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.employeeId.trim() || !form.employeeName.trim() || !form.department.trim()) {
      setError("Please fill in all employee information.");
      return;
    }

    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      setError("Check-out time must be later than check-in time.");
      return;
    }

    const duplicate = getAttendances().some(
      (item) =>
        item.id !== id &&
        item.employeeId === form.employeeId &&
        item.date === form.date
    );

    if (duplicate) {
      setError("An attendance record already exists for this employee and date.");
      return;
    }

    updateAttendance(id, form);
    navigate(`/hr/attendances/${id}`);
  };

  if (!form) {
    return (
      <div className="hr-attendance-form-not-found">
        <h2>Attendance Record Not Found</h2>
        <button onClick={() => navigate("/hr/attendances")}>
          Back to Attendances
        </button>
      </div>
    );
  }

  return (
    <div className="hr-attendance-form-page">
      <button
        className="hr-attendance-form-back"
        onClick={() => navigate("/hr/attendances")}
      >
        <ArrowLeft size={18} /> Back to Attendances
      </button>

      <div className="hr-attendance-form-heading">
        <h1>Edit Attendance</h1>
        <p>Update attendance record {form.id}.</p>
      </div>

      <form className="hr-attendance-form-card" onSubmit={handleSubmit}>
        {error && <div className="hr-attendance-form-error">{error}</div>}

        <h3>Employee Information</h3>

        <div className="hr-attendance-form-grid">
          <label>
            Employee ID *
            <input
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Employee Name *
            <input
              name="employeeName"
              value={form.employeeName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Department *
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Date *
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <h3>Working Hours</h3>

        <div className="hr-attendance-form-grid">
          <label>
            Check In
            <input
              type="time"
              name="checkIn"
              value={form.checkIn}
              onChange={handleChange}
            />
          </label>

          <label>
            Check Out
            <input
              type="time"
              name="checkOut"
              value={form.checkOut}
              onChange={handleChange}
            />
          </label>

          <label>
            Status *
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
            </select>
          </label>
        </div>

        <label className="hr-attendance-form-full">
          Notes
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="4"
            placeholder="Additional notes..."
          />
        </label>

        <div className="hr-attendance-form-actions">
          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/hr/attendances")}
          >
            Cancel
          </button>

          <button type="submit" className="primary">
            <Save size={17} /> Update Attendance
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditAttendance;
