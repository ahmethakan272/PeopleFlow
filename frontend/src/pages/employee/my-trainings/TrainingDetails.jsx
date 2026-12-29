import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./TrainingDetails.css";

function TrainingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [training, setTraining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTraining = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        const trainingsResponse = await api.get(
          `/trainings/employee/${employeeId}`
        );

        const employeeTrainings = Array.isArray(trainingsResponse.data)
          ? trainingsResponse.data
          : [];

        const foundTraining = employeeTrainings.find(
          (item) => String(item.id) === String(id)
        );

        setTraining(foundTraining || null);
      } catch (err) {
        console.error("Training details could not be loaded:", err);
        setError("Training details could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTraining();
  }, [id]);

  const getDisplayStatus = (status) => {
    switch (status) {
      case "COMPLETED":
        return "Completed";
      case "IN_PROGRESS":
        return "In Progress";
      case "PLANNED":
        return "Upcoming";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status || "Unknown";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "training-detail-completed";
      case "IN_PROGRESS":
        return "training-detail-progress";
      case "PLANNED":
        return "training-detail-upcoming";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="training-details-page">
        <div className="training-details-not-found">
          <p>Loading training details...</p>
        </div>
      </div>
    );
  }

  if (error || !training) {
    return (
      <div className="training-details-page">
        <div className="training-details-not-found">
          <h2>{error ? "Error" : "Training Not Found"}</h2>
          <p>
            {error || "The requested training could not be found."}
          </p>
          <button onClick={() => navigate("/employee/my-trainings")}>
            Back to Trainings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="training-details-page">
      <div className="training-details-header">
        <div>
          <button
            className="training-back-button"
            onClick={() => navigate("/employee/my-trainings")}
          >
            ← Back to Trainings
          </button>

          <h1>{training.title}</h1>
          <p>View your training information and progress.</p>
        </div>

        <span
          className={`training-detail-status ${getStatusClass(
            training.status
          )}`}
        >
          {getDisplayStatus(training.status)}
        </span>
      </div>

      <div className="training-details-grid">
        <div className="training-detail-card">
          <span>Training ID</span>
          <h3>{training.id}</h3>
        </div>

        <div className="training-detail-card">
          <span>Provider</span>
          <h3>{training.provider || "-"}</h3>
        </div>

        <div className="training-detail-card">
          <span>Instructor</span>
          <h3>{training.instructor || "-"}</h3>
        </div>

        <div className="training-detail-card">
          <span>Duration</span>
          <h3>
            {training.durationHours != null
              ? `${training.durationHours} hours`
              : "-"}
          </h3>
        </div>

        <div className="training-detail-card">
          <span>Start Date</span>
          <h3>{training.startDate || "-"}</h3>
        </div>

        <div className="training-detail-card">
          <span>End Date</span>
          <h3>{training.endDate || "-"}</h3>
        </div>
      </div>

      <div className="training-detail-card training-description-card">
        <h2>Training Description</h2>
        <p>{training.description || "-"}</p>
      </div>

      <div className="training-detail-card training-certificate-card">
        <div>
          <h2>Certificate</h2>
          <p>
            {training.certificate
              ? "Your certificate is available for this training."
              : "A certificate is not available yet."}
          </p>
        </div>

        <span
          className={
            training.certificate
              ? "certificate-available"
              : "certificate-unavailable"
          }
        >
          {training.certificate ? "Available" : "Not Available"}
        </span>
      </div>
    </div>
  );
}

export default TrainingDetails;