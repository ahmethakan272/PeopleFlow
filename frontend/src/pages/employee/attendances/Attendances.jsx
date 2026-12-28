import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAttendances, getAttendanceStats } from "./attendanceData";
import "./Attendances.css";

function Attendance() {
  const navigate = useNavigate();

  const [attendances] = useState(getAttendances);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const stats = getAttendanceStats();

  const filteredAttendances = attendances.filter((attendance) => {
    const matchesSearch =
      attendance.date.includes(searchTerm) ||
      attendance.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || attendance.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const getStatusClass = (status) => {
    switch (status) {
      case "Present":
        return "attendance-present";
      case "Late":
        return "attendance-late";
      case "Absent":
        return "attendance-absent";
      default:
        return "";
    }
  };

  return (
    <div className="employee-attendance-page">
      <div className="employee-attendance-header">
        <div>
          <h1>My Attendance</h1>
          <p>View your daily attendance records and working hours.</p>
        </div>
      </div>

      <div className="employee-attendance-stats">
        <div className="employee-attendance-stat-card">
          <span>Total Records</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="employee-attendance-stat-card">
          <span>Present</span>
          <h2>{stats.present}</h2>
        </div>

        <div className="employee-attendance-stat-card">
          <span>Late</span>
          <h2>{stats.late}</h2>
        </div>

        <div className="employee-attendance-stat-card">
          <span>Absent</span>
          <h2>{stats.absent}</h2>
        </div>
      </div>

      <div className="employee-attendance-toolbar">
        <input
          type="text"
          placeholder="Search by date or record ID..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Late">Late</option>
          <option value="Absent">Absent</option>
        </select>
      </div>

      <div className="employee-attendance-table-card">
        <div className="employee-attendance-table-header">
          <h2>Attendance History</h2>
          <span>{filteredAttendances.length} records</span>
        </div>

        {filteredAttendances.length === 0 ? (
          <div className="employee-attendance-empty">
            No attendance records found.
          </div>
        ) : (
          <div className="employee-attendance-table-wrapper">
            <table className="employee-attendance-table">
              <thead>
                <tr>
                  <th>Record ID</th>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Working Hours</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredAttendances.map((attendance) => (
                  <tr key={attendance.id}>
                    <td>{attendance.id}</td>
                    <td>{formatDate(attendance.date)}</td>
                    <td>{attendance.checkIn}</td>
                    <td>{attendance.checkOut}</td>
                    <td>{attendance.workingHours} hrs</td>
                    <td>
                      <span
                        className={`employee-attendance-status ${getStatusClass(
                          attendance.status
                        )}`}
                      >
                        {attendance.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="employee-attendance-view-button"
                        onClick={() =>
                          navigate(`/employee/attendances/${attendance.id}`)
                        }
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Attendance;