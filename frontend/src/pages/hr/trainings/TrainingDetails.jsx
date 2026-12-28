
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  GraduationCap,
  CalendarDays,
  Clock,
  MapPin,
  Users,
  UserRound,
  Building2,
} from "lucide-react";
import { getTrainingById } from "./trainingData";
import "./TrainingDetails.css";

function TrainingDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [training, setTraining] = useState(null);

  useEffect(() => {
    setTraining(getTrainingById(id));
  }, [id]);

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  if (!training) {
    return (
      <div className="hr-training-details-page">
        <button
          className="hr-training-details-back"
          onClick={() => navigate("/hr/trainings")}
        >
          <ArrowLeft size={18} />
          Back to Trainings
        </button>
        <h2>Training not found.</h2>
      </div>
    );
  }

  return (
    <div className="hr-training-details-page">
      <div className="hr-training-details-header">
        <button
          className="hr-training-details-back"
          onClick={() => navigate("/hr/trainings")}
        >
          <ArrowLeft size={18} />
          Back to Trainings
        </button>

        <button
          className="hr-training-details-edit"
          onClick={() => navigate(`/hr/trainings/${id}/edit`)}
        >
          <Edit size={17} />
          Edit Training
        </button>
      </div>

      <div className="hr-training-details-title-card">
        <div className="hr-training-details-title-icon">
          <GraduationCap size={28} />
        </div>

        <div className="hr-training-details-title-content">
          <span className="hr-training-details-id">{training.id}</span>
          <h1>{training.title}</h1>
          <p>{training.category} · {training.trainingType}</p>
        </div>

        <span
          className={`hr-training-details-status ${getStatusClass(training.status)}`}
        >
          {training.status}
        </span>
      </div>

      <div className="hr-training-details-stats">
        <div className="hr-training-details-stat">
          <Users size={21} />
          <div>
            <span>Participants</span>
            <strong>
              {training.enrolledCount} / {training.capacity}
            </strong>
          </div>
        </div>

        <div className="hr-training-details-stat">
          <CalendarDays size={21} />
          <div>
            <span>Start Date</span>
            <strong>{training.startDate}</strong>
          </div>
        </div>

        <div className="hr-training-details-stat">
          <Clock size={21} />
          <div>
            <span>Schedule</span>
            <strong>
              {training.startTime} - {training.endTime}
            </strong>
          </div>
        </div>
      </div>

      <div className="hr-training-details-grid">
        <div className="hr-training-details-card">
          <h2>Training Information</h2>

          <div className="hr-training-details-list">
            <div>
              <span>Training Title</span>
              <strong>{training.title}</strong>
            </div>

            <div>
              <span>Category</span>
              <strong>{training.category}</strong>
            </div>

            <div>
              <span>Training Type</span>
              <strong>{training.trainingType}</strong>
            </div>

            <div>
              <span>Trainer</span>
              <strong>{training.trainer}</strong>
            </div>

            <div>
              <span>Department</span>
              <strong>{training.department}</strong>
            </div>

            <div>
              <span>Location</span>
              <strong>
                <MapPin size={15} />
                {training.location}
              </strong>
            </div>
          </div>
        </div>

        <div className="hr-training-details-card">
          <h2>Schedule Information</h2>

          <div className="hr-training-details-list">
            <div>
              <span>Start Date</span>
              <strong>{training.startDate}</strong>
            </div>

            <div>
              <span>End Date</span>
              <strong>{training.endDate}</strong>
            </div>

            <div>
              <span>Start Time</span>
              <strong>{training.startTime}</strong>
            </div>

            <div>
              <span>End Time</span>
              <strong>{training.endTime}</strong>
            </div>

            <div>
              <span>Capacity</span>
              <strong>{training.capacity} participants</strong>
            </div>

            <div>
              <span>Enrolled</span>
              <strong>{training.enrolledCount} participants</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="hr-training-details-card hr-training-details-description">
        <h2>Description</h2>
        <p>{training.description || "No description provided."}</p>
      </div>

      <div className="hr-training-details-card hr-training-details-description">
        <h2>Requirements</h2>
        <p>{training.requirements || "No requirements specified."}</p>
      </div>
    </div>
  );
}

export default TrainingDetails;
