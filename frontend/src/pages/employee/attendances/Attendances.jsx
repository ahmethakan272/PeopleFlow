import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Attendances.css";

function Attendance() {
  const navigate = useNavigate();

  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  useEffect(() => {
    const fetchAttendances = async () => {
      try {
        setLoading(true);
        setError("");

        // Giriş yapan çalışanın profilini getir
        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        // Sadece giriş yapan çalışanın attendance kayıtlarını getir
        const attendanceResponse = await api.get(
          `/attendances/employee/${employeeId}`
        );

        setAttendances(
          Array.isArray(attendanceResponse.data)
            ? attendanceResponse.data
            : []
        );
      } catch (err) {
        console.error("Attendances could not be loaded:", err);
        setError("Attendance records could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendances();
  }, []);

  const stats = useMemo(
    () => ({
      total: attendances.length,
      present: attendances.filter(
        (attendance) => attendance.status === "PRESENT"
      ).length,
      late: attendances.filter(
        (attendance) => attendance.status === "LATE"
      ).length,
      absent: attendances.filter(
        (attendance) => attendance.status === "ABSENT"
      ).length,
    }),
    [attendances]
  );

  const filteredAttendances = attendances.filter((attendance) => {
    const date = attendance.workDate || "";
    const id = String(attendance.id ?? "");

    const matchesSearch =
      date.includes(searchTerm) ||
      id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || attendance.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (date) =>
    date
      ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";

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
        return "attendance-present";
      case "LATE":
        return "attendance-late";
      case "ABSENT":
        return "attendance-absent";
      default:
        return "";
    }
  };

  const formatWorkingHours = (minutes) => {
    if (minutes == null) return "-";
    return `${(minutes / 60).toFixed(2)} hrs`;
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
          <option value="PRESENT">Present</option>
          <option value="LATE">Late</option>
          <option value="ABSENT">Absent</option>
        </select>
      </div>

      <div className="employee-attendance-table-card">
        <div className="employee-attendance-table-header">
          <h2>Attendance History</h2>
          <span>{filteredAttendances.length} records</span>
        </div>

        {loading ? (
          <div className="employee-attendance-empty">
            Loading attendance records...
          </div>
        ) : error ? (
          <div className="employee-attendance-empty">{error}</div>
        ) : filteredAttendances.length === 0 ? (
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
                    <td>{formatDate(attendance.workDate)}</td>
                    <td>{attendance.checkIn || "-"}</td>
                    <td>{attendance.checkOut || "-"}</td>
                    <td>{formatWorkingHours(attendance.totalWorkMinutes)}</td>
                    <td>
                      <span
                        className={`employee-attendance-status ${getStatusClass(
                          attendance.status
                        )}`}
                      >
                        {formatStatus(attendance.status)}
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
