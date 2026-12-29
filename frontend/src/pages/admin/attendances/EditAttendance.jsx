
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../../../api/axios";
import "./AttendanceForm.css";

function EditAttendance() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [attendanceResponse, employeesResponse] = await Promise.all([
          api.get(`/attendances/${id}`),
          api.get("/employees"),
        ]);

        const record = attendanceResponse.data;

        setEmployees(employeesResponse.data);

        setForm({
          employeeId: String(record.employeeId),
          workDate: record.workDate || "",
          checkIn: record.checkIn
            ? record.checkIn.substring(11, 16)
            : "",
          checkOut: record.checkOut
            ? record.checkOut.substring(11, 16)
            : "",
          breakDurationMinutes: record.breakDurationMinutes ?? 0,
          overtimeMinutes: record.overtimeMinutes ?? 0,
          totalWorkMinutes: record.totalWorkMinutes ?? 0,
          status: record.status || "PRESENT",
          description: record.description || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Attendance record could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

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
      checkIn: form.checkIn
        ? `${form.workDate}T${form.checkIn}:00`
        : null,
      checkOut: form.checkOut
        ? `${form.workDate}T${form.checkOut}:00`
        : null,
      breakDurationMinutes: Number(form.breakDurationMinutes),
      overtimeMinutes: Number(form.overtimeMinutes),
      totalWorkMinutes,
      status: form.status,
      description: form.description.trim() || null,
    };

    try {
      setSubmitting(true);

      await api.put(`/attendances/${id}`, payload);

      navigate("/admin/attendances");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Attendance record could not be updated."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="attendance-form-page">
        <p>Loading attendance record...</p>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="attendance-form-page">
        <p>{error || "Attendance record not found."}</p>

        <button
          className="attendance-form-btn cancel"
          onClick={() => navigate("/admin/attendances")}
        >
          Back to Attendance
        </button>
      </div>
    );
  }

  return (
    <div className="attendance-form-page">
      <div className="attendance-form-header">
        <div>
          <h1>Edit Attendance</h1>
          <p>Update the employee attendance record.</p>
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
              >
                <option value="">Select employee</option>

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
              disabled={submitting}
            >
              {submitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditAttendance;
