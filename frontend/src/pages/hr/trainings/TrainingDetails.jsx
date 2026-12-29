
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  GraduationCap,
  Clock,
  Award,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./TrainingDetails.css";

const statusLabels = {
  PLANNED: "Planned",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const formatTrainingDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString();
};

function TrainingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles } = useAuth();

  const canManage = roles.includes("ADMIN") || roles.includes("HR");

  const [training, setTraining] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTraining = async () => {
      try {
        const response = await api.get(`/trainings/${id}`);
        setTraining(response.data);
      } catch (err) {
        console.error("Training details could not be loaded:", err);
        setError(
          err.response?.data?.message ||
            "Training details could not be loaded."
        );
      }
    };

    fetchTraining();
  }, [id]);

  if (error) {
    return (
      <div className="training-details-page">
        <p className="error-message">{error}</p>
        <button
          className="training-details-back"
          type="button"
          onClick={() => navigate("/hr/trainings")}
        >
          <ArrowLeft size={17} /> Back to Trainings
        </button>
      </div>
    );
  }

  if (!training) {
    return (
      <div className="training-details-page">
        <p>Loading training details...</p>
      </div>
    );
  }

  const status = training.status || "PLANNED";

  return (
    <div className="training-details-page">
      <div className="training-details-header">
        <div>
          <button
            className="training-details-back"
            type="button"
            onClick={() => navigate("/hr/trainings")}
          >
            <ArrowLeft size={17} /> Back to Trainings
          </button>

          <h1>Training Details</h1>
          <p>View training program information.</p>
        </div>

        {canManage && (
          <button
            className="training-details-edit"
            type="button"
            onClick={() => navigate(`/hr/trainings/${id}/edit`)}
          >
            <Pencil size={17} /> Edit Training
          </button>
        )}
      </div>

      <div className="training-details-card">
        <div className="training-details-title">
          <div className="training-details-icon">
            <GraduationCap size={26} />
          </div>

          <div>
            <h2>{training.title}</h2>
            <span className={`training-details-status ${status.toLowerCase()}`}>
              {statusLabels[status] || status}
            </span>
          </div>
        </div>

        <div className="training-details-grid">
          <div>
            <span>Employee</span>
            <strong>
              {training.employeeName ||
                (training.employeeId
                  ? `Employee ID: ${training.employeeId}`
                  : "-")}
            </strong>
          </div>

          <div>
            <span>Provider</span>
            <strong>{training.provider || "-"}</strong>
          </div>

          <div>
            <span>Instructor</span>
            <strong>{training.instructor || "-"}</strong>
          </div>

          <div>
            <span>Start Date</span>
            <strong>
              <CalendarDays size={15} />
              {formatTrainingDate(training.startDate)}
            </strong>
          </div>

          <div>
            <span>End Date</span>
            <strong>
              <CalendarDays size={15} />
              {formatTrainingDate(training.endDate)}
            </strong>
          </div>

          <div>
            <span>Duration</span>
            <strong>
              <Clock size={15} />
              {training.durationHours != null
                ? `${training.durationHours} hours`
                : "-"}
            </strong>
          </div>

          <div className="training-details-description">
            <span>Description</span>
            <p>{training.description || "No description provided."}</p>
          </div>

          <div className="training-details-description">
            <span>Certificate</span>
            <strong>
              <Award size={15} />
              {training.certificate || "No certificate information."}
            </strong>
          </div>

          <div>
            <span>Created At</span>
            <strong>
              {training.createdAt
                ? new Date(training.createdAt).toLocaleString()
                : "-"}
            </strong>
          </div>

          <div>
            <span>Last Updated</span>
            <strong>
              {training.updatedAt
                ? new Date(training.updatedAt).toLocaleString()
                : "-"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrainingDetails;
