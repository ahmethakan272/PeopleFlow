import { useNavigate, useParams } from "react-router-dom";
import { getAttendanceById } from "./attendanceData";
import "./AttendanceDetails.css";

function AttendanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const attendance = getAttendanceById(id);

  if (!attendance) {
    return (
      <div className="employee-attendance-details-page">
        <div className="employee-attendance-not-found">
          <h2>Attendance Record Not Found</h2>
          <p>The requested attendance record could not be found.</p>
          <button onClick={() => navigate("/employee/attendances")}>
            Back to Attendance
          </button>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(
    `${attendance.date}T00:00:00`
  ).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const getStatusClass = (status) => {
    switch (status) {
      case "Present":
        return "attendance-detail-present";
      case "Late":
        return "attendance-detail-late";
      case "Absent":
        return "attendance-detail-absent";
      default:
        return "";
    }
  };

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
          {attendance.status}
        </span>
      </div>

      <div className="employee-attendance-detail-grid">
        <div className="employee-attendance-detail-card">
          <span>Record ID</span>
          <h3>{attendance.id}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Employee</span>
          <h3>{attendance.employeeName}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Employee ID</span>
          <h3>{attendance.employeeId}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Date</span>
          <h3>{formattedDate}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Check In</span>
          <h3>{attendance.checkIn}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Check Out</span>
          <h3>{attendance.checkOut}</h3>
        </div>

        <div className="employee-attendance-detail-card">
          <span>Working Hours</span>
          <h3>{attendance.workingHours} hours</h3>
        </div>
      </div>

      <div className="employee-attendance-detail-card employee-attendance-notes">
        <h2>Notes</h2>
        <p>{attendance.notes || "No additional notes."}</p>
      </div>
    </div>
  );
}

export default AttendanceDetails;