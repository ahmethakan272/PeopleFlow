import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Clock3,
  Users,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  X,
  ClipboardList,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Attendances.css";

const statusLabels = {
  PRESENT: "Present",
  ABSENT: "Absent",
  LATE: "Late",
  HALF_DAY: "Half Day",
};

function formatDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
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

function Attendances() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchAttendances = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/attendances");
        setRecords(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Attendance records could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendances();
  }, []);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const searchText = search.toLowerCase();
      const employeeName = (record.employeeName || "").toLowerCase();

      const matchesSearch = employeeName.includes(searchText);

      const matchesStatus =
        statusFilter === "ALL" || record.status === statusFilter;

      const matchesDate =
        !dateFilter || record.workDate === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [records, search, statusFilter, dateFilter]);

  const stats = useMemo(
    () => ({
      total: records.length,
      present: records.filter((r) => r.status === "PRESENT").length,
      late: records.filter((r) => r.status === "LATE").length,
      absent: records.filter((r) => r.status === "ABSENT").length,
    }),
    [records]
  );

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this attendance record?"
      )
    ) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/attendances/${id}`);

      setRecords((currentRecords) =>
        currentRecords.filter((record) => record.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Attendance record could not be deleted."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <div>
          <h1>Attendance</h1>
          <p>Monitor employee attendance and working hours.</p>
        </div>

        {canManage && (
          <button
            className="attendance-primary-btn"
            onClick={() => navigate("/admin/attendances/create")}
          >
            <Plus size={18} />
            Add Record
          </button>
        )}
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat-card">
          <div className="attendance-stat-icon blue">
            <ClipboardList size={21} />
          </div>
          <div>
            <span>Total Records</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Present</span>
            <h3>{stats.present}</h3>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon orange">
            <Clock3 size={21} />
          </div>
          <div>
            <span>Late Arrivals</span>
            <h3>{stats.late}</h3>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon red">
            <AlertCircle size={21} />
          </div>
          <div>
            <span>Absent</span>
            <h3>{stats.absent}</h3>
          </div>
        </div>
      </div>

      <div className="attendance-table-card">
        <div className="attendance-table-heading">
          <div>
            <h2>Attendance Records</h2>
            <p>View and manage employee attendance records.</p>
          </div>

          <span className="attendance-record-count">
            {filteredRecords.length} records
          </span>
        </div>

        <div className="attendance-filters">
          <div className="attendance-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="attendance-filter-control">
            <CalendarDays size={17} />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by date"
            />
          </div>

          <select
            className="attendance-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="PRESENT">Present</option>
            <option value="LATE">Late</option>
            <option value="ABSENT">Absent</option>
            <option value="HALF_DAY">Half Day</option>
          </select>

          {(search || dateFilter || statusFilter !== "ALL") && (
            <button
              className="attendance-clear-btn"
              onClick={() => {
                setSearch("");
                setDateFilter("");
                setStatusFilter("ALL");
              }}
            >
              <X size={15} />
              Clear
            </button>
          )}
        </div>

        {error && (
          <div style={{ padding: "12px 24px", color: "#dc2626" }}>
            {error}
          </div>
        )}

        <div className="attendance-table-wrapper">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Work Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Break</th>
                <th>Overtime</th>
                <th>Working Hours</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="attendance-empty-state">
                    Loading attendance records...
                  </td>
                </tr>
              ) : filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <div className="attendance-employee-cell">
                        <div className="attendance-avatar">
                          {(record.employeeName || "?").charAt(0)}
                        </div>
                        <div>
                          <strong>
                            {record.employeeName || "Unknown Employee"}
                          </strong>
                          <span>ID: {record.employeeId}</span>
                        </div>
                      </div>
                    </td>

                    <td>{formatDate(record.workDate)}</td>
                    <td>{formatTime(record.checkIn)}</td>
                    <td>{formatTime(record.checkOut)}</td>
                    <td>{formatMinutes(record.breakDurationMinutes)}</td>
                    <td>{formatMinutes(record.overtimeMinutes)}</td>
                    <td>{formatMinutes(record.totalWorkMinutes)}</td>

                    <td>
                      <span
                        className={`attendance-status-badge ${(record.status || "")
                          .toLowerCase()
                          .replace("_", "-")}`}
                      >
                        {statusLabels[record.status] || record.status || "-"}
                      </span>
                    </td>

                    <td>
                      <div className="attendance-row-actions">
                        <button
                          className="attendance-action-btn"
                          title="View details"
                          onClick={() =>
                            navigate(`/admin/attendances/${record.id}`)
                          }
                        >
                          <Eye size={16} />
                        </button>

                        {canManage && (
                          <button
                            className="attendance-action-btn edit"
                            title="Edit record"
                            onClick={() =>
                              navigate(`/admin/attendances/${record.id}/edit`)
                            }
                          >
                            <Pencil size={16} />
                          </button>
                        )}

                        {isAdmin && (
                          <button
                            className="attendance-action-btn delete"
                            title="Delete record"
                            disabled={deletingId === record.id}
                            onClick={() => handleDelete(record.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="attendance-empty-state">
                    <Users size={28} />
                    <strong>No attendance records found</strong>
                    <span>Try changing your search or filters.</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Attendances;
