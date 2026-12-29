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
        console.error("Attendance details could not be loaded:", err);
        setError("Attendance record could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [id]);

  const formatTime = (dateTime) => {
    if (!dateTime) return "-";

    return new Date(dateTime).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatMinutes = (minutes) => {
    if (minutes == null) return "-";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "PRESENT":
        return "present";
      case "LATE":
        return "late";
      case "ABSENT":
        return "absent";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="attendance-details-page">
        <p>Loading attendance details...</p>
      </div>
    );
  }

  if (error || !attendance) {
    return (
      <div className="attendance-details-page">
        <h2>Attendance record not found.</h2>
        <p>{error || "The requested record could not be found."}</p>
        <button onClick={() => navigate("/manager/attendances")}>
          Back to Attendance
        </button>
      </div>
    );
  }

  return (
    <div className="attendance-details-page">
      <div className="attendance-details-header">
        <div>
          <h1>Attendance Details</h1>
          <p>View attendance information for this employee.</p>
        </div>

        <button
          className="attendance-back-button"
          onClick={() => navigate("/manager/attendances")}
        >
          Back to Attendance
        </button>
      </div>

      <div className="attendance-details-card">
        <div className="attendance-details-title">
          <div>
            <h2>{attendance.employeeName || "Unknown Employee"}</h2>
            <span>Employee ID: {attendance.employeeId ?? "-"}</span>
          </div>

          <span
            className={`attendance-status ${getStatusClass(attendance.status)}`}
          >
            {attendance.status?.replaceAll("_", " ") || "-"}
          </span>
        </div>

        <div className="attendance-details-grid">
          <div>
            <span>Attendance ID</span>
            <strong>{attendance.id}</strong>
          </div>

          <div>
            <span>Work Date</span>
            <strong>{attendance.workDate || "-"}</strong>
          </div>

          <div>
            <span>Check In</span>
            <strong>{formatTime(attendance.checkIn)}</strong>
          </div>

          <div>
            <span>Check Out</span>
            <strong>{formatTime(attendance.checkOut)}</strong>
          </div>

          <div>
            <span>Total Work Time</span>
            <strong>{formatMinutes(attendance.totalWorkMinutes)}</strong>
          </div>

          <div>
            <span>Break Duration</span>
            <strong>{formatMinutes(attendance.breakDurationMinutes)}</strong>
          </div>

          <div>
            <span>Overtime</span>
            <strong>{formatMinutes(attendance.overtimeMinutes)}</strong>
          </div>

          <div>
            <span>Created At</span>
            <strong>{attendance.createdAt || "-"}</strong>
          </div>

          <div>
            <span>Last Updated</span>
            <strong>{attendance.updatedAt || "-"}</strong>
          </div>
        </div>

        <div className="attendance-description">
          <h3>Description</h3>
          <p>{attendance.description || "No description available."}</p>
        </div>
      </div>
    </div>
  );
}

export default AttendanceDetails;
