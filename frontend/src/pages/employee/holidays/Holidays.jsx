import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHolidays, getHolidayStats } from "./holidayData";
import "./Holidays.css";

function Holidays() {
  const navigate = useNavigate();
  const [holidays] = useState(getHolidays);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const stats = useMemo(() => getHolidayStats(), [holidays]);

  const filteredHolidays = holidays.filter((holiday) => {
    const matchesSearch =
      holiday.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      holiday.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === "All" || holiday.type === selectedType;

    return matchesSearch && matchesType;
  });

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="employee-holidays-page">
      <div className="employee-holidays-header">
        <div>
          <h1>Public Holidays</h1>
          <p>View official holidays and upcoming days off.</p>
        </div>
      </div>

      <div className="employee-holiday-stats">
        <div className="employee-holiday-stat-card">
          <span>Total Holidays</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="employee-holiday-stat-card">
          <span>Upcoming Holidays</span>
          <h2>{stats.upcoming}</h2>
        </div>

        <div className="employee-holiday-stat-card">
          <span>Official Holidays</span>
          <h2>{stats.official}</h2>
        </div>
      </div>

      <div className="employee-holidays-toolbar">
        <input
          type="text"
          placeholder="Search holidays..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedType}
          onChange={(event) => setSelectedType(event.target.value)}
        >
          <option value="All">All Types</option>
          <option value="National Holiday">National Holiday</option>
        </select>
      </div>

      <div className="employee-holidays-table-card">
        <div className="employee-holidays-table-header">
          <h2>Holiday Calendar</h2>
          <span>{filteredHolidays.length} holidays</span>
        </div>

        {filteredHolidays.length === 0 ? (
          <div className="employee-holidays-empty">
            No holidays found.
          </div>
        ) : (
          <div className="employee-holidays-table-wrapper">
            <table className="employee-holidays-table">
              <thead>
                <tr>
                  <th>Holiday</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredHolidays.map((holiday) => {
                  const isUpcoming =
                    new Date(`${holiday.date}T00:00:00`) >=
                    new Date(new Date().setHours(0, 0, 0, 0));

                  return (
                    <tr key={holiday.id}>
                      <td>
                        <div className="employee-holiday-name">
                          <strong>{holiday.name}</strong>
                          <small>{holiday.id}</small>
                        </div>
                      </td>

                      <td>{formatDate(holiday.date)}</td>
                      <td>{holiday.type}</td>

                      <td>
                        <span
                          className={`employee-holiday-status ${
                            isUpcoming ? "upcoming" : "past"
                          }`}
                        >
                          {isUpcoming ? "Upcoming" : "Passed"}
                        </span>
                      </td>

                      <td>
                        <button
                          className="employee-holiday-view-button"
                          onClick={() =>
                            navigate(`/employee/holidays/${holiday.id}`)
                          }
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Holidays;