import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTrainingById } from "./trainingData";
import "./TrainingDetails.css";

function TrainingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [training, setTraining] = useState(null);

  useEffect(() => {
    setTraining(getTrainingById(id));
  }, [id]);

  if (!training) {
    return (
      <div className="training-details-page">
        <div className="training-details-not-found">
          <h2>Training Not Found</h2>
          <p>The requested training could not be found.</p>
          <button onClick={() => navigate("/employee/my-trainings")}>
            Back to Trainings
          </button>
        </div>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "training-detail-completed";
      case "In Progress":
        return "training-detail-progress";
      case "Upcoming":
        return "training-detail-upcoming";
      default:
        return "";
    }
  };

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
          {training.status}
        </span>
      </div>

      <div className="training-details-grid">
        <div className="training-detail-card">
          <span>Training ID</span>
          <h3>{training.id}</h3>
        </div>

        <div className="training-detail-card">
          <span>Category</span>
          <h3>{training.category}</h3>
        </div>

        <div className="training-detail-card">
          <span>Instructor</span>
          <h3>{training.instructor}</h3>
        </div>

        <div className="training-detail-card">
          <span>Duration</span>
          <h3>{training.duration}</h3>
        </div>

        <div className="training-detail-card">
          <span>Start Date</span>
          <h3>{training.startDate}</h3>
        </div>

        <div className="training-detail-card">
          <span>End Date</span>
          <h3>{training.endDate}</h3>
        </div>
      </div>

      <div className="training-detail-card training-description-card">
        <h2>Training Description</h2>
        <p>{training.description}</p>
      </div>

      <div className="training-detail-card training-progress-card">
        <div className="training-progress-heading">
          <h2>Training Progress</h2>
          <strong>{training.progress}%</strong>
        </div>

        <div className="training-detail-progress-track">
          <div
            className="training-detail-progress-fill"
            style={{ width: `${training.progress}%` }}
          />
        </div>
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