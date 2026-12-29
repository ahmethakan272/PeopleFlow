import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Holidays.css";

function Holidays() {
  const navigate = useNavigate();

  const [holidays, setHolidays] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/holidays");
        setHolidays(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Holidays could not be loaded:", err);
        setError("Holidays could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHolidays();
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const stats = useMemo(() => {
    return {
      total: holidays.length,
      upcoming: holidays.filter(
        (holiday) => new Date(`${holiday.startDate}T00:00:00`) >= today
      ).length,
      official: holidays.filter(
        (holiday) => holiday.officialHoliday
      ).length,
    };
  }, [holidays]);

  const filteredHolidays = holidays.filter((holiday) => {
    const searchText = searchTerm.toLowerCase();

    const matchesSearch =
      (holiday.name || "").toLowerCase().includes(searchText);

    const matchesType =
      selectedType === "All" ||
      (selectedType === "Official" && holiday.officialHoliday) ||
      (selectedType === "Non-official" && !holiday.officialHoliday);

    return matchesSearch && matchesType;
  });

  const formatDate = (date) => {
    if (!date) return "-";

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
          <option value="Official">Official Holidays</option>
          <option value="Non-official">Non-official Holidays</option>
        </select>
      </div>

      <div className="employee-holidays-table-card">
        <div className="employee-holidays-table-header">
          <h2>Holiday Calendar</h2>
          <span>{filteredHolidays.length} holidays</span>
        </div>

        {loading ? (
          <div className="employee-holidays-empty">
            Loading holidays...
          </div>
        ) : error ? (
          <div className="employee-holidays-empty">
            {error}
          </div>
        ) : filteredHolidays.length === 0 ? (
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
                    new Date(`${holiday.startDate}T00:00:00`) >= today;

                  return (
                    <tr key={holiday.id}>
                      <td>
                        <div className="employee-holiday-name">
                          <strong>{holiday.name}</strong>
                          <small>{holiday.id}</small>
                        </div>
                      </td>

                      <td>{formatDate(holiday.startDate)}</td>

                      <td>
                        {holiday.officialHoliday ? "Official" : "Non-official"}
                      </td>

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
