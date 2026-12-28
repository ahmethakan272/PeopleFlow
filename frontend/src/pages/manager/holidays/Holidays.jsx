import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHolidays, getHolidayStats } from "./holidayData";
import "./Holidays.css";

function Holidays() {
  const navigate = useNavigate();

  const [holidays] = useState(() => getHolidays());
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const stats = useMemo(() => getHolidayStats(), []);

  const filteredHolidays = holidays.filter((holiday) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      holiday.id.toLowerCase().includes(search) ||
      holiday.name.toLowerCase().includes(search) ||
      holiday.description.toLowerCase().includes(search);

    const matchesType =
      typeFilter === "All" || holiday.type === typeFilter;

    const matchesStatus =
      statusFilter === "All" || holiday.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusClass = (status) => {
    return status === "Active"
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
          <span>National Holidays</span>
          <h2>{stats.national}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Company Holidays</span>
          <h2>{stats.company}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Official Holidays</span>
          <h2>{stats.official}</h2>
        </div>

        <div className="holiday-stat-card">
          <span>Active Holidays</span>
          <h2>{stats.active}</h2>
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
          <option value="National">National</option>
          <option value="Company">Company</option>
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
              <th>Type</th>
              <th>Official</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredHolidays.length > 0 ? (
              filteredHolidays.map((holiday) => (
                <tr key={holiday.id}>
                  <td>
                    <strong>{holiday.name}</strong>
                    <small>{holiday.id}</small>
                  </td>
                  <td>{holiday.date}</td>
                  <td>{holiday.endDate}</td>
                  <td>{holiday.type}</td>
                  <td>
                    <span
                      className={
                        holiday.isOfficial
                          ? "holiday-official"
                          : "holiday-unofficial"
                      }
                    >
                      {holiday.isOfficial ? "Yes" : "No"}
                    </span>
                  </td>
                  <td>
                    <span className={`holiday-status ${getStatusClass(holiday.status)}`}>
                      {holiday.status}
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
                <td colSpan="7" className="holiday-empty">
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