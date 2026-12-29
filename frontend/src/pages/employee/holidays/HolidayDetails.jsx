import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./HolidayDetails.css";

function HolidayDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [holiday, setHoliday] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHoliday = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/holidays/${id}`);
        setHoliday(response.data);
      } catch (err) {
        console.error("Holiday could not be loaded:", err);
        setError("The requested holiday could not be found.");
      } finally {
        setLoading(false);
      }
    };

    fetchHoliday();
  }, [id]);

  if (loading) {
    return (
      <div className="employee-holiday-details-page">
        <div className="employee-holiday-not-found">
          <p>Loading holiday details...</p>
        </div>
      </div>
    );
  }

  if (error || !holiday) {
    return (
      <div className="employee-holiday-details-page">
        <div className="employee-holiday-not-found">
          <h2>Holiday Not Found</h2>
          <p>{error || "The requested holiday could not be found."}</p>
          <button onClick={() => navigate("/employee/holidays")}>
            Back to Holidays
          </button>
        </div>
      </div>
    );
  }

  const startDate = new Date(`${holiday.startDate}T00:00:00`);
  const endDate = new Date(`${holiday.endDate}T00:00:00`);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isUpcoming = endDate >= today;

  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  const formattedDay = startDate.toLocaleDateString("en-GB", {
    weekday: "long",
  });

  return (
    <div className="employee-holiday-details-page">
      <div className="employee-holiday-details-header">
        <div>
          <button
            className="employee-holiday-back-button"
            onClick={() => navigate("/employee/holidays")}
          >
            ← Back to Holidays
          </button>

          <h1>{holiday.name}</h1>
          <p>Public holiday information and details.</p>
        </div>

        <span
          className={`employee-holiday-detail-status ${
            isUpcoming ? "upcoming" : "past"
          }`}
        >
          {isUpcoming ? "Upcoming" : "Passed"}
        </span>
      </div>

      <div className="employee-holiday-detail-card">
        <div className="employee-holiday-calendar-icon">📅</div>

        <span className="employee-holiday-detail-label">Holiday Date</span>
        <h2>{formatDate(startDate)}</h2>
        <p>{formattedDay}</p>

        {holiday.endDate !== holiday.startDate && (
          <p>Ends: {formatDate(endDate)}</p>
        )}
      </div>

      <div className="employee-holiday-detail-grid">
        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Holiday ID</span>
          <h3>{holiday.id}</h3>
        </div>

        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Holiday Type</span>
          <h3>{holiday.officialHoliday ? "Official" : "Non-official"}</h3>
        </div>

        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Official Holiday</span>
          <h3>{holiday.officialHoliday ? "Yes" : "No"}</h3>
        </div>

        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Active</span>
          <h3>{holiday.active ? "Yes" : "No"}</h3>
        </div>
      </div>

      <div className="employee-holiday-detail-card employee-holiday-description">
        <h2>Description</h2>
        <p>{holiday.description || "No description available."}</p>
      </div>
    </div>
  );
}

export default HolidayDetails;
