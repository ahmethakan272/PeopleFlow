import { useNavigate, useParams } from "react-router-dom";
import { getAttendanceById } from "./attendanceData";
import "./AttendanceDetails.css";

function AttendanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const attendance = getAttendanceById(id);

  if (!attendance) {
    return (
      <div className="attendance-details-page">
        <h2>Attendance record not found.</h2>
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
            <h2>{attendance.employeeName}</h2>
            <span>{attendance.employeeId}</span>
          </div>

          <span
            className={`attendance-status ${
              attendance.status === "Present"
                ? "present"
                : attendance.status === "Late"
                ? "late"
                : "absent"
            }`}
          >
            {attendance.status}
          </span>
        </div>

        <div className="attendance-details-grid">
          <div>
            <span>Department</span>
            <strong>{attendance.department}</strong>
          </div>

          <div>
            <span>Date</span>
            <strong>{attendance.date}</strong>
          </div>

          <div>
            <span>Check In</span>
            <strong>{attendance.checkIn || "-"}</strong>
          </div>

          <div>
            <span>Check Out</span>
            <strong>{attendance.checkOut || "-"}</strong>
          </div>

          <div>
            <span>Work Hours</span>
            <strong>{attendance.workHours} hours</strong>
          </div>

          <div>
            <span>Attendance ID</span>
            <strong>{attendance.id}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AttendanceDetails;