
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus, Search, Eye, Edit, Trash2, Clock, Users, CalendarDays,
} from "lucide-react";
import {
  getAttendances,
  saveAttendances,
  deleteAttendance,
} from "./attendanceData";
import "./Attendances.css";

function Attendances() {
  const navigate = useNavigate();
  const [attendances, setAttendances] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadData = () => setAttendances(getAttendances());

  useEffect(() => {
    loadData();
  }, []);

  const filteredAttendances = useMemo(() => {
    return attendances.filter((item) => {
      const text = `${item.employeeName} ${item.employeeId} ${item.department}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [attendances, search, statusFilter]);

  const today = new Date().toISOString().slice(0, 10);

  const todayRecords = attendances.filter((item) => item.date === today);
  const presentCount = todayRecords.filter(
    (item) => item.status === "Present"
  ).length;
  const lateCount = todayRecords.filter(
    (item) => item.status === "Late"
  ).length;
  const absentCount = todayRecords.filter(
    (item) => item.status === "Absent"
  ).length;

  const handleDelete = (id) => {
    if (!window.confirm("Delete this attendance record?")) return;
    deleteAttendance(id);
    loadData();
  };

  return (
    <div className="hr-attendances-page">
      <div className="hr-attendances-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Track and manage employee attendance records.</p>
        </div>

        <button
          className="hr-attendances-add"
          onClick={() => navigate("/hr/attendances/create")}
        >
          <Plus size={18} /> Add Attendance
        </button>
      </div>

      <div className="hr-attendances-stats">
        <div className="hr-attendance-stat">
          <Users size={22} />
          <div><span>Today's Records</span><strong>{todayRecords.length}</strong></div>
        </div>
        <div className="hr-attendance-stat">
          <CalendarDays size={22} />
          <div><span>Present</span><strong>{presentCount}</strong></div>
        </div>
        <div className="hr-attendance-stat">
          <Clock size={22} />
          <div><span>Late</span><strong>{lateCount}</strong></div>
        </div>
        <div className="hr-attendance-stat">
          <Users size={22} />
          <div><span>Absent</span><strong>{absentCount}</strong></div>
        </div>
      </div>

      <div className="hr-attendances-toolbar">
        <div className="hr-attendances-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee, ID or department..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Late">Late</option>
          <option value="Absent">Absent</option>
        </select>
      </div>

      <div className="hr-attendances-table-card">
        <div className="hr-attendances-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendances.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.employeeName}</strong>
                    <small>{item.employeeId}</small>
                  </td>
                  <td>{item.department}</td>
                  <td>{item.date}</td>
                  <td>{item.checkIn || "—"}</td>
                  <td>{item.checkOut || "—"}</td>
                  <td>
                    <span className={`hr-attendance-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="hr-attendance-actions">
                      <button title="Details" onClick={() => navigate(`/hr/attendances/${item.id}`)}><Eye size={17} /></button>
                      <button title="Edit" onClick={() => navigate(`/hr/attendances/${item.id}/edit`)}><Edit size={17} /></button>
                      <button title="Delete" onClick={() => handleDelete(item.id)}><Trash2 size={17} /></button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAttendances.length === 0 && (
                <tr><td colSpan="7" className="hr-attendance-empty">No attendance records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Attendances;
