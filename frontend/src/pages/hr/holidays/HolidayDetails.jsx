import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, CalendarDays } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./HolidayDetails.css";

function formatHolidayDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function HolidayDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles } = useAuth();

  const canManage =
    roles.includes("ADMIN") || roles.includes("HR");

  const [holiday, setHoliday] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHoliday = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/holidays/${id}`);
        setHoliday(response.data);
      } catch (error) {
        console.error("Holiday details error:", error);

        alert(
          error.response?.data?.message ||
            "Holiday could not be found."
        );

        navigate("/hr/holidays");
      } finally {
        setLoading(false);
      }
    };

    fetchHoliday();
  }, [id, navigate]);

  if (loading) {
    return <p>Loading holiday details...</p>;
  }

  if (!holiday) return null;

  return (
    <div className="holiday-details-page">
      <div className="holiday-details-header">
        <div>
          <button
            className="holiday-details-back"
            type="button"
            onClick={() => navigate("/hr/holidays")}
          >
            <ArrowLeft size={17} /> Back to Holidays
          </button>

          <h1>Holiday Details</h1>
          <p>View holiday information.</p>
        </div>

        {canManage && (
          <button
            className="holiday-details-edit"
            type="button"
            onClick={() => navigate(`/hr/holidays/${id}/edit`)}
          >
            <Pencil size={17} /> Edit Holiday
          </button>
        )}
      </div>

      <div className="holiday-details-card">
        <div className="holiday-details-title">
          <div className="holiday-details-icon">
            <CalendarDays size={26} />
          </div>

          <div>
            <h2>{holiday.name}</h2>
            <span
              className={`holiday-type-badge ${
                holiday.officialHoliday ? "official" : "company"
              }`}
            >
              {holiday.officialHoliday
                ? "Official Holiday"
                : "Company Holiday"}
            </span>
          </div>
        </div>

        <div className="holiday-details-grid">
          <div>
            <span>Start Date</span>
            <strong>{formatHolidayDate(holiday.startDate)}</strong>
          </div>

          <div>
            <span>End Date</span>
            <strong>{formatHolidayDate(holiday.endDate)}</strong>
          </div>

          <div>
            <span>Holiday Type</span>
            <strong>
              {holiday.officialHoliday ? "Official" : "Company"}
            </strong>
          </div>

          <div>
            <span>Status</span>
            <strong
              className={
                holiday.active ? "active-text" : "inactive-text"
              }
            >
              {holiday.active ? "Active" : "Inactive"}
            </strong>
          </div>

          <div className="holiday-details-description">
            <span>Description</span>
            <p>
              {holiday.description || "No description provided."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HolidayDetails;
