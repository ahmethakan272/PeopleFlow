import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAttendances, getAttendanceStats } from "./attendanceData";
import "./Attendance.css";

function Attendance() {
  const navigate = useNavigate();

  const [attendances] = useState(() => getAttendances());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const filteredAttendances = useMemo(() => {
    return attendances.filter((attendance) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        attendance.employeeName.toLowerCase().includes(search) ||
        attendance.employeeId.toLowerCase().includes(search) ||
        attendance.department.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || attendance.status === statusFilter;

      const matchesDate =
        !dateFilter || attendance.date === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [attendances, searchTerm, statusFilter, dateFilter]);

  const stats = getAttendanceStats(filteredAttendances);

  const getStatusClass = (status) => {
    switch (status) {
      case "Present":
        return "present";
      case "Late":
        return "late";
      case "Absent":
        return "absent";
      default:
        return "";
    }
  };

  return (
    <div className="manager-attendance-page">
      <div className="attendance-header">
        <div>
          <h1>Attendance</h1>
          <p>View your team's attendance records.</p>
        </div>
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat-card">
          <span>Total Records</span>
          <strong>{stats.total}</strong>
        </div>

        <div className="attendance-stat-card">
          <span>Present</span>
          <strong>{stats.present}</strong>
        </div>

        <div className="attendance-stat-card">
          <span>Late</span>
          <strong>{stats.late}</strong>
        </div>

        <div className="attendance-stat-card">
          <span>Absent</span>
          <strong>{stats.absent}</strong>
        </div>
      </div>

      <div className="attendance-filters">
        <input
          type="text"
          placeholder="Search employee, ID or department..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Late">Late</option>
          <option value="Absent">Absent</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(event) => setDateFilter(event.target.value)}
        />
      </div>

      <div className="attendance-table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Work Hours</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredAttendances.length > 0 ? (
              filteredAttendances.map((attendance) => (
                <tr key={attendance.id}>
                  <td>
                    <strong>{attendance.employeeName}</strong>
                    <small>{attendance.employeeId}</small>
                  </td>
                  <td>{attendance.department}</td>
                  <td>{attendance.date}</td>
                  <td>{attendance.checkIn || "-"}</td>
                  <td>{attendance.checkOut || "-"}</td>
                  <td>{attendance.workHours} h</td>
                  <td>
                    <span
                      className={`attendance-status ${getStatusClass(
                        attendance.status
                      )}`}
                    >
                      {attendance.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="attendance-view-button"
                      onClick={() =>
                        navigate(`/manager/attendances/${attendance.id}`)
                      }
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="attendance-empty">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;