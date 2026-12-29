import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./AttendanceDetails.css";

function AttendanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/attendances/${id}`);
        setAttendance(response.data);
      } catch (err) {
        console.error("Attendance detail could not be loaded:", err);
        setError("Attendance record could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [id]);

  const formatDate = (date) =>
    date
      ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "-";

  const formatDateTime = (dateTime) =>
    dateTime
      ? new Date(dateTime).toLocaleString("en-GB", {
          day: "2-digit",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "-";

  const formatWorkingHours = (minutes) =>
    minutes == null ? "-" : `${(minutes / 60).toFixed(2)} hours`;

  const formatStatus = (status) => {
    switch (status) {
      case "PRESENT":
        return "Present";
      case "LATE":
        return "Late";
      case "ABSENT":
        return "Absent";
      default:
        return status || "-";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "PRESENT":
        return "attendance-detail-present";
      case "LATE":
        return "attendance-detail-late";
      case "ABSENT":
        return "attendance-detail-absent";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="employee-attendance-details-page">
        <div className="employee-attendance-not-found">
          <p>Loading attendance details...</p>
        </div>
      </div>
    );
  }

  if (error || !attendance) {
    return (
      <div className="employee-attendance-details-page">
        <div className="employee-attendance-not-found">
          <h2>Attendance Record Not Found</h2>
          <p>{error || "The requested attendance record could not be found."}</p>
          <button onClick={() => navigate("/employee/attendances")}>
            Back to Attendance
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-attendance-details-page">
      <div className="employee-attendance-details-header">
        <div>
          <button
            className="employee-attendance-back-button"
            onClick={() => navigate("/employee/attendances")}
          >
            ← Back to Attendance
          </button>

          <h1>Attendance Details</h1>
          <p>View your daily attendance information.</p>
        </div>

        <span
          className={`attendance-detail-status ${getStatusClass(
            attendance.status
          )}`}
        >
          {formatStatus(attendance.status)}
        </span>
      </div>

      <div className="employee-attendance-detail-grid">
        <div className="employee-attendance-detail-card">
          <span>Record ID</span>
          <h3>{attendance.id}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Employee</span>
          <h3>{attendance.employeeName || "-"}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Employee ID</span>
          <h3>{attendance.employeeId ?? "-"}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Date</span>
          <h3>{formatDate(attendance.workDate)}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Check In</span>
          <h3>{formatDateTime(attendance.checkIn)}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Check Out</span>
          <h3>{formatDateTime(attendance.checkOut)}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Working Hours</span>
          <h3>{formatWorkingHours(attendance.totalWorkMinutes)}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Break Duration</span>
          <h3>{attendance.breakDurationMinutes ?? 0} minutes</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Overtime</span>
          <h3>{attendance.overtimeMinutes ?? 0} minutes</h3>
        </div>
      </div>

      <div className="employee-attendance-detail-card employee-attendance-notes">
        <h2>Notes</h2>
        <p>{attendance.description || "No additional notes."}</p>
      </div>
    </div>
  );
}

export default AttendanceDetails;