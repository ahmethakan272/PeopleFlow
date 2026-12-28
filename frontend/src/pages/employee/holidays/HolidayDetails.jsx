import { useNavigate, useParams } from "react-router-dom";
import { getHolidayById } from "./holidayData";
import "./HolidayDetails.css";

function HolidayDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const holiday = getHolidayById(id);

  if (!holiday) {
    return (
      <div className="employee-holiday-details-page">
        <div className="employee-holiday-not-found">
          <h2>Holiday Not Found</h2>
          <p>The requested holiday could not be found.</p>
          <button onClick={() => navigate("/employee/holidays")}>
            Back to Holidays
          </button>
        </div>
      </div>
    );
  }

  const holidayDate = new Date(`${holiday.date}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isUpcoming = holidayDate >= today;

  const formattedDate = holidayDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const formattedDay = holidayDate.toLocaleDateString("en-GB", {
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
        <h2>{formattedDate}</h2>
        <p>{formattedDay}</p>
      </div>

      <div className="employee-holiday-detail-grid">
        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Holiday ID</span>
          <h3>{holiday.id}</h3>
        </div>

        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Holiday Type</span>
          <h3>{holiday.type}</h3>
        </div>

        <div className="employee-holiday-detail-card">
          <span className="employee-holiday-detail-label">Official Holiday</span>
          <h3>{holiday.isOfficial ? "Yes" : "No"}</h3>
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