import { useNavigate, useParams } from "react-router-dom";
import { getTrainingById } from "./trainingData";
import "./TrainingDetails.css";

function TrainingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const training = getTrainingById(id);

  if (!training) {
    return (
      <div className="training-details-page">
        <h2>Training Not Found</h2>
        <button onClick={() => navigate("/manager/trainings")}>
          Back to Trainings
        </button>
      </div>
    );
  }

  return (
    <div className="training-details-page">
      <div className="training-details-header">
        <div>
          <h1>Training Details</h1>
          <p>View training program information and participants.</p>
        </div>

        <button
          className="training-back-btn"
          onClick={() => navigate("/manager/trainings")}
        >
          Back to Trainings
        </button>
      </div>

      <div className="training-details-card">
        <div className="training-details-title">
          <div>
            <h2>{training.title}</h2>
            <span>{training.id}</span>
          </div>

          <span className={`training-status ${training.status.toLowerCase()}`}>
            {training.status}
          </span>
        </div>

        <div className="training-details-grid">
          <div className="training-detail-item">
            <span>Category</span>
            <strong>{training.category}</strong>
          </div>

          <div className="training-detail-item">
            <span>Instructor</span>
            <strong>{training.instructor}</strong>
          </div>

          <div className="training-detail-item">
            <span>Start Date</span>
            <strong>{training.startDate}</strong>
          </div>

          <div className="training-detail-item">
            <span>End Date</span>
            <strong>{training.endDate}</strong>
          </div>

          <div className="training-detail-item">
            <span>Duration</span>
            <strong>{training.duration} Hours</strong>
          </div>

          <div className="training-detail-item">
            <span>Location</span>
            <strong>{training.location}</strong>
          </div>
        </div>

        <div className="training-description">
          <h3>Description</h3>
          <p>{training.description}</p>
        </div>

        <div className="training-participants">
          <h3>Participants ({training.participants.length})</h3>

          {training.participants.length > 0 ? (
            <div className="participants-table-container">
              <table className="participants-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Employee Name</th>
                  </tr>
                </thead>

                <tbody>
                  {training.participants.map((participant) => (
                    <tr key={participant.employeeId}>
                      <td>{participant.employeeId}</td>
                      <td>{participant.employeeName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-participants">No participants assigned.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TrainingDetails;