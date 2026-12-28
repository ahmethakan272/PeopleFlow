
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  CalendarDays,
  PartyPopper,
  Building2,
  Clock,
} from "lucide-react";
import {
  getHolidayById,
  formatHolidayDate,
} from "./holidaysData";
import "./HolidayDetails.css";

function HolidayDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [holiday, setHoliday] = useState(null);

  useEffect(() => {
    setHoliday(getHolidayById(id));
  }, [id]);

  if (!holiday) {
    return (
      <div className="hr-holiday-details-page">
        <button
          className="hr-holiday-details-back"
          onClick={() => navigate("/hr/holidays")}
        >
          <ArrowLeft size={18} />
          Back to Holidays
        </button>

        <h2>Holiday not found.</h2>
      </div>
    );
  }

  return (
    <div className="hr-holiday-details-page">
      <div className="hr-holiday-details-header">
        <button
          className="hr-holiday-details-back"
          onClick={() => navigate("/hr/holidays")}
        >
          <ArrowLeft size={18} />
          Back to Holidays
        </button>

        <button
          className="hr-holiday-details-edit"
          onClick={() => navigate(`/hr/holidays/${id}/edit`)}
        >
          <Edit size={17} />
          Edit Holiday
        </button>
      </div>

      <div className="hr-holiday-details-title-card">
        <div className="hr-holiday-details-icon">
          {holiday.isOfficial ? (
            <PartyPopper size={28} />
          ) : (
            <Building2 size={28} />
          )}
        </div>

        <div className="hr-holiday-details-title-content">
          <span className="hr-holiday-details-id">{holiday.id}</span>
          <h1>{holiday.name}</h1>
          <p>{holiday.type} Holiday</p>
        </div>

        <span
          className={`hr-holiday-details-status ${
            holiday.status?.toLowerCase()
          }`}
        >
          {holiday.status}
        </span>
      </div>

      <div className="hr-holiday-details-stats">
        <div className="hr-holiday-details-stat">
          <CalendarDays size={22} />
          <div>
            <span>Start Date</span>
            <strong>{formatHolidayDate(holiday.date)}</strong>
          </div>
        </div>

        <div className="hr-holiday-details-stat">
          <Clock size={22} />
          <div>
            <span>End Date</span>
            <strong>{formatHolidayDate(holiday.endDate)}</strong>
          </div>
        </div>

        <div className="hr-holiday-details-stat">
          <PartyPopper size={22} />
          <div>
            <span>Official Holiday</span>
            <strong>{holiday.isOfficial ? "Yes" : "No"}</strong>
          </div>
        </div>
      </div>

      <div className="hr-holiday-details-card">
        <h2>Holiday Information</h2>

        <div className="hr-holiday-details-list">
          <div>
            <span>Holiday Name</span>
            <strong>{holiday.name}</strong>
          </div>

          <div>
            <span>Holiday ID</span>
            <strong>{holiday.id}</strong>
          </div>

          <div>
            <span>Type</span>
            <strong>{holiday.type}</strong>
          </div>

          <div>
            <span>Start Date</span>
            <strong>{formatHolidayDate(holiday.date)}</strong>
          </div>

          <div>
            <span>End Date</span>
            <strong>{formatHolidayDate(holiday.endDate)}</strong>
          </div>

          <div>
            <span>Official Holiday</span>
            <strong>{holiday.isOfficial ? "Yes" : "No"}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong>{holiday.status}</strong>
          </div>
        </div>
      </div>

      <div className="hr-holiday-details-card">
        <h2>Description</h2>
        <p className="hr-holiday-details-description">
          {holiday.description || "No description provided."}
        </p>
      </div>
    </div>
  );
}

export default HolidayDetails;
