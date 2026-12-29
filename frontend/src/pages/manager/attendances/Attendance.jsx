import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Attendance.css";

function Attendance() {
  const navigate = useNavigate();

  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  useEffect(() => {
    const fetchDepartmentAttendances = async () => {
      try {
        setLoading(true);
        setError("");

        const profileResponse = await api.get("/employees/me");
        const manager = profileResponse.data;

        if (!manager?.departmentId) {
          setAttendances([]);
          setError("Your department information could not be found.");
          return;
        }

        const employeesResponse = await api.get(
          `/employees/department/${manager.departmentId}`
        );

        const employees = Array.isArray(employeesResponse.data)
          ? employeesResponse.data
          : [];

        const employeeIds = new Set(
          employees.map((employee) => employee.id)
        );

        const attendanceResponse = await api.get("/attendances");

        const allAttendances = Array.isArray(attendanceResponse.data)
          ? attendanceResponse.data
          : [];

        const departmentAttendances = allAttendances.filter(
          (attendance) => employeeIds.has(attendance.employeeId)
        );

        setAttendances(departmentAttendances);
      } catch (error) {
        console.error("Departman attendance kayıtları alınamadı:", error);
        setAttendances([]);
        setError("Failed to load attendance records.");
      } finally {
        setLoading(false);
      }
    };

    fetchDepartmentAttendances();
  }, []);

  const filteredAttendances = useMemo(() => {
    return attendances.filter((attendance) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        String(attendance.employeeName || "").toLowerCase().includes(search) ||
        String(attendance.employeeId || "").includes(search) ||
        String(attendance.id || "").includes(search);

      const matchesStatus =
        statusFilter === "All" || attendance.status === statusFilter;

      const matchesDate =
        !dateFilter || attendance.workDate === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [attendances, searchTerm, statusFilter, dateFilter]);

  const stats = useMemo(
    () => ({
      total: filteredAttendances.length,
      present: filteredAttendances.filter(
        (item) => item.status === "PRESENT"
      ).length,
      late: filteredAttendances.filter(
        (item) => item.status === "LATE"
      ).length,
      absent: filteredAttendances.filter(
        (item) => item.status === "ABSENT"
      ).length,
    }),
    [filteredAttendances]
  );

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

  const formatTime = (dateTime) => {
    if (!dateTime) return "-";

    return new Date(dateTime).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatWorkHours = (minutes) => {
    if (minutes == null) return "-";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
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
          placeholder="Search employee or ID..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="PRESENT">Present</option>
          <option value="ABSENT">Absent</option>
          <option value="LATE">Late</option>
          <option value="HALF_DAY">Half Day</option>
          <option value="ON_LEAVE">On Leave</option>
          <option value="HOLIDAY">Holiday</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(event) => setDateFilter(event.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading attendance records...</p>
      ) : error ? (
        <p className="attendance-empty">{error}</p>
      ) : (
        <div className="attendance-table-container">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Work Hours</th>
                <th>Overtime</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendances.length > 0 ? (
                filteredAttendances.map((attendance) => (
                  <tr key={attendance.id}>
                    <td>{attendance.employeeName || "-"}</td>
                    <td>{attendance.employeeId ?? "-"}</td>
                    <td>{attendance.workDate || "-"}</td>
                    <td>{formatTime(attendance.checkIn)}</td>
                    <td>{formatTime(attendance.checkOut)}</td>
                    <td>{formatWorkHours(attendance.totalWorkMinutes)}</td>
                    <td>{formatWorkHours(attendance.overtimeMinutes)}</td>
                    <td>
                      <span
                        className={`attendance-status ${getStatusClass(
                          attendance.status
                        )}`}
                      >
                        {attendance.status?.replaceAll("_", " ") || "-"}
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
                  <td colSpan="9" className="attendance-empty">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Attendance;
