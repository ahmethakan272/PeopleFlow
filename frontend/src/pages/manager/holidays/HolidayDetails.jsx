import { useNavigate, useParams } from "react-router-dom";
import { getHolidayById } from "./holidayData";
import "./HolidayDetails.css";

function HolidayDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const holiday = getHolidayById(id);

  if (!holiday) {
    return (
      <div className="holiday-details-page">
        <h2>Holiday Not Found</h2>
        <button onClick={() => navigate("/manager/holidays")}>
          Back to Holidays
        </button>
      </div>
    );
  }

  return (
    <div className="holiday-details-page">
      <div className="holiday-details-header">
        <div>
          <h1>Holiday Details</h1>
          <p>View holiday information and dates.</p>
        </div>

        <button
          className="holiday-back-btn"
          onClick={() => navigate("/manager/holidays")}
        >
          Back to Holidays
        </button>
      </div>

      <div className="holiday-details-card">
        <div className="holiday-details-title">
          <div>
            <h2>{holiday.name}</h2>
            <span>{holiday.id}</span>
          </div>

          <span
            className={`holiday-detail-status ${
              holiday.status === "Active"
                ? "holiday-detail-active"
                : "holiday-detail-inactive"
            }`}
          >
            {holiday.status}
          </span>
        </div>

        <div className="holiday-details-grid">
          <div className="holiday-detail-item">
            <span>Holiday Name</span>
            <strong>{holiday.name}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Start Date</span>
            <strong>{holiday.date}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>End Date</span>
            <strong>{holiday.endDate}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Holiday Type</span>
            <strong>{holiday.type}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Official Holiday</span>
            <strong>{holiday.isOfficial ? "Yes" : "No"}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Status</span>
            <strong>{holiday.status}</strong>
          </div>
        </div>

        <div className="holiday-description">
          <h3>Description</h3>
          <p>{holiday.description || "No description available."}</p>
        </div>
      </div>
    </div>
  );
}

export default HolidayDetails;