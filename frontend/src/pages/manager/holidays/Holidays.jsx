import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Holidays.css";

function Holidays() {
  const navigate = useNavigate();

  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/holidays");
        setHolidays(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Holiday fetch error:", err);
        setError("Holidays could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchHolidays();
  }, []);

  const stats = useMemo(() => ({
    total: holidays.length,
    official: holidays.filter((holiday) => holiday.officialHoliday).length,
    unofficial: holidays.filter((holiday) => !holiday.officialHoliday).length,
    active: holidays.filter((holiday) => holiday.active).length,
    inactive: holidays.filter((holiday) => !holiday.active).length,
  }), [holidays]);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const filteredHolidays = holidays.filter((holiday) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      String(holiday.id).includes(search) ||
      (holiday.name || "").toLowerCase().includes(search) ||
      (holiday.description || "").toLowerCase().includes(search);

    const matchesType =
      typeFilter === "All" ||
      (typeFilter === "Official" && holiday.officialHoliday) ||
      (typeFilter === "Unofficial" && !holiday.officialHoliday);

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Active" && holiday.active) ||
      (statusFilter === "Inactive" && !holiday.active);

    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusClass = (active) => {
    return active
      ? "holiday-status-active"
      : "holiday-status-inactive";
  };

  return (
    <div className="holidays-page">
      <div className="holidays-header">
        <div>
          <h1>Holidays</h1>
          <p>View company holidays and official public holidays.</p>
        </div>
      </div>

      <div className="holidays-stats">
        <div className="holiday-stat-card">
          <span>Total Holidays</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Official Holidays</span>
          <h2>{stats.official}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Unofficial Holidays</span>
          <h2>{stats.unofficial}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Active Holidays</span>
          <h2>{stats.active}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Inactive Holidays</span>
          <h2>{stats.inactive}</h2>
        </div>
      </div>

      <div className="holidays-filters">
        <input
          type="text"
          placeholder="Search holiday name or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="Official">Official</option>
          <option value="Unofficial">Unofficial</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="holidays-table-container">
        <table className="holidays-table">
          <thead>
            <tr>
              <th>Holiday</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Official</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="holiday-empty">
                  Loading holidays...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="6" className="holiday-empty">
                  {error}
                </td>
              </tr>
            ) : filteredHolidays.length > 0 ? (
              filteredHolidays.map((holiday) => (
                <tr key={holiday.id}>
                  <td>
                    <strong>{holiday.name}</strong>
                    <small>#{holiday.id}</small>
                  </td>

                  <td>{formatDate(holiday.startDate)}</td>
                  <td>{formatDate(holiday.endDate)}</td>

                  <td>
                    <span
                      className={
                        holiday.officialHoliday
                          ? "holiday-official"
                          : "holiday-unofficial"
                      }
                    >
                      {holiday.officialHoliday ? "Yes" : "No"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`holiday-status ${getStatusClass(holiday.active)}`}
                    >
                      {holiday.active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="holiday-view-btn"
                      onClick={() =>
                        navigate(`/manager/holidays/${holiday.id}`)
                      }
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="holiday-empty">
                  No holidays found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Holidays;

