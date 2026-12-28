import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  UserRound,
  Clock3,
  Timer,
  BriefcaseBusiness,
} from "lucide-react";

import api from "../../../api/axios";
import "./AttendanceDetails.css";

const statusLabels = {
  PRESENT: "Present",
  ABSENT: "Absent",
  LATE: "Late",
  HALF_DAY: "Half Day",
};

function formatDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(dateTime) {
  if (!dateTime) return "-";

  const date = new Date(dateTime);

  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatMinutes(minutes) {
  if (minutes === null || minutes === undefined) return "-";

  const value = Number(minutes);

  if (!Number.isFinite(value)) return "-";

  const hours = Math.floor(value / 60);
  const remainingMinutes = value % 60;

  if (hours === 0) return `${remainingMinutes} min`;
  if (remainingMinutes === 0) return `${hours}h`;

  return `${hours}h ${remainingMinutes}m`;
}

function AttendanceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/attendances/${id}`);
        setRecord(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Attendance record could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [id]);

  if (loading) {
    return (
      <div className="attendance-details-page">
        <p>Loading attendance details...</p>
      </div>
    );
  }

  if (error || !record) {
    return (
      <div className="attendance-details-page">
        <h2>{error || "Attendance record not found."}</h2>
        <button
          className="attendance-details-back"
          onClick={() => navigate("/admin/attendances")}
        >
          <ArrowLeft size={16} /> Back to Attendance
        </button>
      </div>
    );
  }

  const status = record.status || "";

  return (
    <div className="attendance-details-page">
      <div className="attendance-details-header">
        <div>
          <h1>Attendance Details</h1>
          <p>View the employee attendance record information.</p>
        </div>

        <div className="attendance-details-header-actions">
          <button
            className="attendance-details-back"
            onClick={() => navigate("/admin/attendances")}
          >
            <ArrowLeft size={16} /> Back
          </button>

          <button
            className="attendance-details-edit"
            onClick={() =>
              navigate(`/admin/attendances/${record.id}/edit`)
            }
          >
            <Pencil size={16} /> Edit Record
          </button>
        </div>
      </div>

      <div className="attendance-details-card">
        <div className="attendance-details-profile">
          <div className="attendance-details-avatar">
            {(record.employeeName || "?").charAt(0)}
          </div>

          <div>
            <h2>{record.employeeName || "Unknown Employee"}</h2>
            <p>Employee ID: {record.employeeId ?? "-"}</p>
            <span
              className={`attendance-details-status ${status
                .toLowerCase()
                .replace("_", "-")}`}
            >
              {statusLabels[status] || status || "-"}
            </span>
          </div>
        </div>

        <div className="attendance-details-section">
          <h3>
            <UserRound size={17} /> Employee Information
          </h3>

          <div className="attendance-details-grid">
            <div>
              <span>Employee Name</span>
              <strong>{record.employeeName || "-"}</strong>
            </div>

            <div>
              <span>Employee ID</span>
              <strong>{record.employeeId ?? "-"}</strong>
            </div>
          </div>
        </div>

        <div className="attendance-details-section">
          <h3>
            <CalendarDays size={17} /> Attendance Information
          </h3>

          <div className="attendance-details-grid">
            <div>
              <span>Work Date</span>
              <strong>{formatDate(record.workDate)}</strong>
            </div>

            <div>
              <span>Attendance Status</span>
              <strong>{statusLabels[status] || status || "-"}</strong>
            </div>

            <div>
              <span>Check In</span>
              <strong>{formatTime(record.checkIn)}</strong>
            </div>

            <div>
              <span>Check Out</span>
              <strong>{formatTime(record.checkOut)}</strong>
            </div>
          </div>
        </div>

        <div className="attendance-details-section">
          <h3>
            <Clock3 size={17} /> Working Time
          </h3>

          <div className="attendance-details-grid">
            <div>
              <span>Total Working Time</span>
              <strong>{formatMinutes(record.totalWorkMinutes)}</strong>
            </div>

            <div>
              <span>Break Duration</span>
              <strong>{formatMinutes(record.breakDurationMinutes)}</strong>
            </div>

            <div>
              <span>Overtime</span>
              <strong>{formatMinutes(record.overtimeMinutes)}</strong>
            </div>
          </div>
        </div>

        {record.description && (
          <div className="attendance-details-section">
            <h3>
              <BriefcaseBusiness size={17} /> Description
            </h3>
            <p>{record.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AttendanceDetails;
