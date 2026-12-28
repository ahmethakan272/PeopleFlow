import { useNavigate, useParams } from "react-router-dom";
import { getEvaluationById } from "./performanceData";
import "./PerformanceDetails.css";

function PerformanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const evaluation = getEvaluationById(id);

  if (!evaluation) {
    return (
      <div className="performance-details-page">
        <h2>Evaluation not found.</h2>
        <button onClick={() => navigate("/manager/performances")}>
          Back to Performance
        </button>
      </div>
    );
  }

  return (
    <div className="performance-details-page">
      <div className="performance-details-header">
        <div>
          <h1>Performance Details</h1>
          <p>Review employee performance evaluation.</p>
        </div>

        <button
          className="performance-back-button"
          onClick={() => navigate("/manager/performances")}
        >
          Back to Performance
        </button>
      </div>

      <div className="performance-details-card">
        <div className="performance-details-title">
          <div>
            <h2>{evaluation.employeeName}</h2>
            <span>{evaluation.employeeId}</span>
          </div>

          <span
            className={`performance-status ${
              evaluation.status === "Completed" ? "completed" : "pending"
            }`}
          >
            {evaluation.status}
          </span>
        </div>

        <div className="performance-details-grid">
          <div>
            <span>Department</span>
            <strong>{evaluation.department}</strong>
          </div>

          <div>
            <span>Position</span>
            <strong>{evaluation.position}</strong>
          </div>

          <div>
            <span>Evaluation Period</span>
            <strong>{evaluation.evaluationPeriod}</strong>
          </div>

          <div>
            <span>Evaluation Date</span>
            <strong>{evaluation.evaluationDate}</strong>
          </div>

          <div>
            <span>Reviewer</span>
            <strong>{evaluation.reviewer}</strong>
          </div>

          <div>
            <span>Score</span>
            <strong>
              {evaluation.status === "Completed"
                ? `${evaluation.score}%`
                : "Not evaluated"}
            </strong>
          </div>
        </div>

        <div className="performance-feedback">
          <div>
            <h3>Strengths</h3>
            <p>{evaluation.strengths || "No information provided."}</p>
          </div>

          <div>
            <h3>Areas for Improvement</h3>
            <p>{evaluation.improvements || "No information provided."}</p>
          </div>

          <div>
            <h3>Comments</h3>
            <p>{evaluation.comments || "No comments provided."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDetails;