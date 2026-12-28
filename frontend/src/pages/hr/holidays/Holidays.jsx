
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Edit,
  CalendarDays,
  PartyPopper,
  Building2,
} from "lucide-react";
import {
  getHolidays,
  formatHolidayDate,
} from "./holidaysData";
import "./Holidays.css";

function Holidays() {
  const navigate = useNavigate();

  const [holidays, setHolidays] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setHolidays(getHolidays());
  }, []);

  const filteredHolidays = useMemo(() => {
    return holidays.filter((holiday) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        holiday.name?.toLowerCase().includes(search) ||
        holiday.description?.toLowerCase().includes(search) ||
        holiday.type?.toLowerCase().includes(search);

      const matchesType =
        typeFilter === "All" || holiday.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" || holiday.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [holidays, searchTerm, typeFilter, statusFilter]);

  const totalHolidays = holidays.length;
  const officialHolidays = holidays.filter(
    (holiday) => holiday.isOfficial
  ).length;
  const companyHolidays = holidays.filter(
    (holiday) => !holiday.isOfficial
  ).length;
  const activeHolidays = holidays.filter(
    (holiday) => holiday.status === "Active"
  ).length;

  const getStatusClass = (status) =>
    status?.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="hr-holidays-page">
      <div className="hr-holidays-header">
        <div>
          <h1>Holidays</h1>
          <p>Manage public and company holidays.</p>
        </div>

        <button
          className="hr-holidays-add-btn"
          onClick={() => navigate("/hr/holidays/create")}
        >
          <Plus size={18} />
          Add Holiday
        </button>
      </div>

      <div className="hr-holidays-stats">
        <div className="hr-holidays-stat-card">
          <div className="hr-holidays-stat-icon blue">
            <CalendarDays size={22} />
          </div>
          <div>
            <span>Total Holidays</span>
            <strong>{totalHolidays}</strong>
          </div>
        </div>

        <div className="hr-holidays-stat-card">
          <div className="hr-holidays-stat-icon green">
            <PartyPopper size={22} />
          </div>
          <div>
            <span>Official Holidays</span>
            <strong>{officialHolidays}</strong>
          </div>
        </div>

        <div className="hr-holidays-stat-card">
          <div className="hr-holidays-stat-icon purple">
            <Building2 size={22} />
          </div>
          <div>
            <span>Company Holidays</span>
            <strong>{companyHolidays}</strong>
          </div>
        </div>

        <div className="hr-holidays-stat-card">
          <div className="hr-holidays-stat-icon orange">
            <CalendarDays size={22} />
          </div>
          <div>
            <span>Active Holidays</span>
            <strong>{activeHolidays}</strong>
          </div>
        </div>
      </div>

      <div className="hr-holidays-toolbar">
        <div className="hr-holidays-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search holidays..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="National">National</option>
          <option value="Religious">Religious</option>
          <option value="Company">Company</option>
          <option value="Other">Other</option>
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

      <div className="hr-holidays-table-container">
        <table className="hr-holidays-table">
          <thead>
            <tr>
              <th>Holiday Name</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Type</th>
              <th>Official</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredHolidays.length > 0 ? (
              filteredHolidays.map((holiday) => (
                <tr key={holiday.id}>
                  <td>
                    <div className="hr-holidays-name">
                      <strong>{holiday.name}</strong>
                      <span>{holiday.id}</span>
                    </div>
                  </td>

                  <td>{formatHolidayDate(holiday.date)}</td>
                  <td>{formatHolidayDate(holiday.endDate)}</td>

                  <td>
                    <span className="hr-holidays-type">
                      {holiday.type}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`hr-holidays-official ${
                        holiday.isOfficial ? "yes" : "no"
                      }`}
                    >
                      {holiday.isOfficial ? "Yes" : "No"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`hr-holidays-status ${getStatusClass(
                        holiday.status
                      )}`}
                    >
                      {holiday.status}
                    </span>
                  </td>

                  <td>
                    <div className="hr-holidays-actions">
                      <button
                        title="View Holiday"
                        onClick={() =>
                          navigate(`/hr/holidays/${holiday.id}`)
                        }
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit Holiday"
                        onClick={() =>
                          navigate(`/hr/holidays/${holiday.id}/edit`)
                        }
                      >
                        <Edit size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="hr-holidays-empty">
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
