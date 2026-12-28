
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  User,
  Building2,
  CalendarDays,
  Clock,
  Timer,
  FileText,
} from "lucide-react";
import {
  getAttendanceById,
  calculateAttendanceHours,
  formatAttendanceHours,
} from "./attendanceData";
import "./AttendanceDetails.css";

function AttendanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState(null);

  useEffect(() => {
    setAttendance(getAttendanceById(id));
  }, [id]);

  if (!attendance) {
    return (
      <div className="hr-attendance-details-not-found">
        <h2>Attendance Record Not Found</h2>
        <button onClick={() => navigate("/hr/attendances")}>
          Back to Attendances
        </button>
      </div>
    );
  }

  const totalHours = calculateAttendanceHours(
    attendance.checkIn,
    attendance.checkOut
  );

  return (
    <div className="hr-attendance-details-page">
      <button
        className="hr-attendance-details-back"
        onClick={() => navigate("/hr/attendances")}
      >
        <ArrowLeft size={18} />
        Back to Attendances
      </button>

      <div className="hr-attendance-details-header">
        <div>
          <div className="hr-attendance-details-title-row">
            <h1>Attendance Details</h1>
            <span className={`hr-attendance-details-status ${attendance.status.toLowerCase()}`}>
              {attendance.status}
            </span>
          </div>
          <p>{attendance.id} · {attendance.date}</p>
        </div>

        <button
          className="hr-attendance-details-edit"
          onClick={() => navigate(`/hr/attendances/${attendance.id}/edit`)}
        >
          <Edit size={17} />
          Edit Attendance
        </button>
      </div>

      <div className="hr-attendance-details-summary">
        <div className="hr-attendance-details-summary-card">
          <Clock size={22} />
          <span>Check In</span>
          <strong>{attendance.checkIn || "—"}</strong>
        </div>

        <div className="hr-attendance-details-summary-card">
          <Clock size={22} />
          <span>Check Out</span>
          <strong>{attendance.checkOut || "—"}</strong>
        </div>

        <div className="hr-attendance-details-summary-card">
          <Timer size={22} />
          <span>Total Working Hours</span>
          <strong>{formatAttendanceHours(totalHours)}</strong>
        </div>
      </div>

      <div className="hr-attendance-details-content">
        <section className="hr-attendance-details-card">
          <h3>Employee Information</h3>

          <div className="hr-attendance-details-grid">
            <div className="hr-attendance-details-info">
              <User size={19} />
              <div>
                <span>Employee Name</span>
                <strong>{attendance.employeeName}</strong>
              </div>
            </div>

            <div className="hr-attendance-details-info">
              <FileText size={19} />
              <div>
                <span>Employee ID</span>
                <strong>{attendance.employeeId}</strong>
              </div>
            </div>

            <div className="hr-attendance-details-info">
              <Building2 size={19} />
              <div>
                <span>Department</span>
                <strong>{attendance.department}</strong>
              </div>
            </div>

            <div className="hr-attendance-details-info">
              <CalendarDays size={19} />
              <div>
                <span>Attendance Date</span>
                <strong>{attendance.date}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="hr-attendance-details-card">
          <h3>Attendance Information</h3>

          <div className="hr-attendance-details-grid">
            <div className="hr-attendance-details-info">
              <Clock size={19} />
              <div>
                <span>Check In Time</span>
                <strong>{attendance.checkIn || "Not recorded"}</strong>
              </div>
            </div>

            <div className="hr-attendance-details-info">
              <Clock size={19} />
              <div>
                <span>Check Out Time</span>
                <strong>{attendance.checkOut || "Not recorded"}</strong>
              </div>
            </div>

            <div className="hr-attendance-details-info">
              <Timer size={19} />
              <div>
                <span>Working Hours</span>
                <strong>{formatAttendanceHours(totalHours)}</strong>
              </div>
            </div>

            <div className="hr-attendance-details-info">
              <CalendarDays size={19} />
              <div>
                <span>Status</span>
                <strong>{attendance.status}</strong>
              </div>
            </div>
          </div>
        </section>

        {attendance.notes && (
          <section className="hr-attendance-details-card">
            <h3>Additional Notes</h3>
            <p className="hr-attendance-details-notes">{attendance.notes}</p>
          </section>
        )}
      </div>
    </div>
  );
}

export default AttendanceDetails;
