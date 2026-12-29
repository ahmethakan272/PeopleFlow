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
        console.error("Holiday fetch error:", err);
        setError("Holiday could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchHoliday();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatDateTime = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-GB");
  };

  if (loading) {
    return (
      <div className="holiday-details-page">
        <p>Loading holiday...</p>
      </div>
    );
  }

  if (error || !holiday) {
    return (
      <div className="holiday-details-page">
        <h2>Holiday Not Found</h2>
        <p>{error || "The requested holiday could not be found."}</p>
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
            <h2>{holiday.name || "-"}</h2>
            <span>Holiday #{holiday.id}</span>
          </div>

          <span
            className={`holiday-detail-status ${
              holiday.active
                ? "holiday-detail-active"
                : "holiday-detail-inactive"
            }`}
          >
            {holiday.active ? "Active" : "Inactive"}
          </span>
        </div>

        <div className="holiday-details-grid">
          <div className="holiday-detail-item">
            <span>Holiday Name</span>
            <strong>{holiday.name || "-"}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Start Date</span>
            <strong>{formatDate(holiday.startDate)}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>End Date</span>
            <strong>{formatDate(holiday.endDate)}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Official Holiday</span>
            <strong>{holiday.officialHoliday ? "Yes" : "No"}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Status</span>
            <strong>{holiday.active ? "Active" : "Inactive"}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Created At</span>
            <strong>{formatDateTime(holiday.createdAt)}</strong>
          </div>

          <div className="holiday-detail-item">
            <span>Updated At</span>
            <strong>{formatDateTime(holiday.updatedAt)}</strong>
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

