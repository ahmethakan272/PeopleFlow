import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  CalendarDays,
  Flag,
  Clock,
  CheckCircle2,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Holidays.css";

function formatHolidayDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function Holidays() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [officialFilter, setOfficialFilter] = useState("ALL");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [calendarDate, setCalendarDate] = useState(new Date(2027, 0, 1));

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        setLoading(true);

        const response = await api.get("/holidays");
        setHolidays(response.data || []);
      } catch (error) {
        console.error("Holiday list error:", error);
        alert(
          error.response?.data?.message ||
            "Holidays could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHolidays();
  }, []);

  const filteredHolidays = useMemo(() => {
    return holidays.filter((holiday) => {
      const matchesSearch = (holiday.name || "")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesOfficial =
        officialFilter === "ALL" ||
        String(holiday.officialHoliday) === officialFilter;

      const matchesActive =
        activeFilter === "ALL" ||
        String(holiday.active) === activeFilter;

      return matchesSearch && matchesOfficial && matchesActive;
    });
  }, [holidays, search, officialFilter, activeFilter]);

  const stats = [
    {
      label: "Total Holidays",
      value: holidays.length,
      icon: CalendarDays,
      color: "blue",
    },
    {
      label: "Official Holidays",
      value: holidays.filter((h) => h.officialHoliday).length,
      icon: Flag,
      color: "purple",
    },
    {
      label: "Company Holidays",
      value: holidays.filter((h) => !h.officialHoliday).length,
      icon: Clock,
      color: "orange",
    },
    {
      label: "Active Holidays",
      value: holidays.filter((h) => h.active).length,
      icon: CheckCircle2,
      color: "green",
    },
  ];

  const handleDelete = async (id) => {
    if (!isAdmin) return;

    if (!window.confirm("Are you sure you want to delete this holiday?")) {
      return;
    }

    try {
      await api.delete(`/holidays/${id}`);

      setHolidays((prev) =>
        prev.filter((holiday) => String(holiday.id) !== String(id))
      );

      alert("Holiday deleted successfully.");
    } catch (error) {
      console.error("Holiday delete error:", error);
      alert(
        error.response?.data?.message ||
          "Holiday could not be deleted. Please try again."
      );
    }
  };

  const changeMonth = (direction) => {
    setCalendarDate((prev) =>
      new Date(prev.getFullYear(), prev.getMonth() + direction, 1)
    );
  };

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarCells = [
    ...Array((firstDay + 6) % 7).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const getHolidayForDay = (day) => {
    if (!day) return null;

    const date = [
      year,
      String(month + 1).padStart(2, "0"),
      String(day).padStart(2, "0"),
    ].join("-");

    return holidays.find(
      (holiday) =>
        holiday.active &&
        date >= holiday.startDate &&
        date <= holiday.endDate
    );
  };

  return (
    <div className="holidays-page">
      <div className="holidays-header">
        <div>
          <h1>Holiday Calendar</h1>
          <p>View and manage company holidays and important dates.</p>
        </div>

        {canManage && (
          <button
            className="holidays-primary-btn"
            onClick={() => navigate("/hr/holidays/create")}
          >
            <Plus size={18} />
            Add Holiday
          </button>
        )}
      </div>

      <div className="holidays-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="holidays-stat-card" key={stat.label}>
              <div className={`holidays-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <span>{stat.label}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="holidays-content-grid">
        <section className="holidays-calendar-card">
          <div className="holidays-card-heading">
            <div>
              <h3>Calendar</h3>
              <p>Monthly holiday overview</p>
            </div>

            <div className="holidays-calendar-controls">
              <button
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft size={18} />
              </button>

              <strong>
                {calendarDate.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </strong>

              <button
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="holidays-calendar">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div className="holidays-weekday" key={day}>
                {day}
              </div>
            ))}

            {calendarCells.map((day, index) => {
              const holiday = getHolidayForDay(day);

              return (
                <div
                  key={index}
                  className={`holidays-calendar-day ${
                    holiday ? "has-holiday" : ""
                  }`}
                  title={holiday?.name || ""}
                >
                  {day && (
                    <>
                      <span>{day}</span>
                      {holiday && (
                        <span className="holidays-day-marker">
                          {holiday.name}
                        </span>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="holidays-legend">
            <span>
              <i className="official-dot" /> Official holiday
            </span>
            <span>
              <i className="company-dot" /> Company holiday
            </span>
          </div>
        </section>

        <section className="holidays-upcoming-card">
          <div className="holidays-card-heading">
            <div>
              <h3>Holiday List</h3>
              <p>{filteredHolidays.length} holidays found</p>
            </div>
          </div>

          <div className="holidays-search">
            <Search size={17} />
            <input
              placeholder="Search holidays..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="holidays-filters">
            <select
              value={officialFilter}
              onChange={(e) => setOfficialFilter(e.target.value)}
            >
              <option value="ALL">All Types</option>
              <option value="true">Official</option>
              <option value="false">Company</option>
            </select>

            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>

          <div className="holidays-list">
            {loading ? (
              <div className="holidays-empty">Loading holidays...</div>
            ) : (
              <>
                {filteredHolidays.map((holiday) => (
                  <div className="holidays-list-item" key={holiday.id}>
                    <div className="holidays-date-box">
                      <strong>
                        {new Date(`${holiday.startDate}T00:00:00`).getDate()}
                      </strong>
                      <span>
                        {new Date(
                          `${holiday.startDate}T00:00:00`
                        ).toLocaleDateString("en-US", {
                          month: "short",
                        })}
                      </span>
                    </div>

                    <div className="holidays-list-info">
                      <strong>{holiday.name}</strong>
                      <span>
                        {formatHolidayDate(holiday.startDate)}
                        {holiday.endDate !== holiday.startDate &&
                          ` – ${formatHolidayDate(holiday.endDate)}`}
                      </span>
                      <small>
                        {holiday.officialHoliday
                          ? "Official holiday"
                          : "Company holiday"}
                        {!holiday.active && " • Inactive"}
                      </small>
                    </div>

                    <div className="holidays-item-actions">
                      <button
                        title="View"
                        onClick={() =>
                          navigate(`/hr/holidays/${holiday.id}`)
                        }
                      >
                        <Eye size={16} />
                      </button>

                      {canManage && (
                        <button
                          title="Edit"
                          onClick={() =>
                            navigate(`/hr/holidays/${holiday.id}/edit`)
                          }
                        >
                          <Pencil size={16} />
                        </button>
                      )}

                      {isAdmin && (
                        <button
                          className="delete"
                          title="Delete"
                          onClick={() => handleDelete(holiday.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {filteredHolidays.length === 0 && (
                  <div className="holidays-empty">No holidays found.</div>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Holidays;
