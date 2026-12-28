import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEvaluationById } from "./performanceData";
import "./PerformanceDetails.css";

function PerformanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evaluation, setEvaluation] = useState(null);

  useEffect(() => {
    setEvaluation(getEvaluationById(id));
  }, [id]);

  if (!evaluation) {
    return (
      <div className="performance-details-page">
        <div className="performance-details-not-found">
          <h2>Evaluation Not Found</h2>
          <p>The requested performance evaluation could not be found.</p>
          <button onClick={() => navigate("/employee/my-performances")}>
            Back to Performance
          </button>
        </div>
      </div>
    );
  }

  const scoreItems = [
    { label: "Technical Skills", score: evaluation.technicalSkills },
    { label: "Communication", score: evaluation.communication },
    { label: "Teamwork", score: evaluation.teamwork },
    { label: "Problem Solving", score: evaluation.problemSolving },
  ];

  return (
    <div className="performance-details-page">
      <div className="performance-details-header">
        <div>
          <button
            className="performance-back-button"
            onClick={() => navigate("/employee/my-performances")}
          >
            ← Back to Performance
          </button>

          <h1>Performance Details</h1>
          <p>Review your evaluation results and manager feedback.</p>
        </div>

        <span className="performance-details-status">
          {evaluation.status}
        </span>
      </div>

      <div className="performance-overview-card">
        <div>
          <span className="performance-overview-label">Review Period</span>
          <h2>{evaluation.reviewPeriod}</h2>
        </div>

        <div>
          <span className="performance-overview-label">Review Date</span>
          <h2>{evaluation.reviewDate}</h2>
        </div>

        <div>
          <span className="performance-overview-label">Reviewer</span>
          <h2>{evaluation.reviewer}</h2>
        </div>

        <div className="performance-overall-score">
          <span className="performance-overview-label">Overall Score</span>
          <h2>{evaluation.overallScore}/5</h2>
        </div>
      </div>

      <div className="performance-details-card">
        <h2>Performance Breakdown</h2>

        <div className="performance-score-list">
          {scoreItems.map((item) => (
            <div className="performance-score-item" key={item.label}>
              <div className="performance-score-heading">
                <span>{item.label}</span>
                <strong>{item.score}/5</strong>
              </div>

              <div className="performance-progress-track">
                <div
                  className="performance-progress-fill"
                  style={{
                    width: `${(item.score / 5) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="performance-feedback-grid">
        <div className="performance-details-card">
          <h2>Strengths</h2>
          <p>{evaluation.strengths || "No strengths provided."}</p>
        </div>

        <div className="performance-details-card">
          <h2>Areas for Improvement</h2>
          <p>
            {evaluation.improvements || "No improvement areas provided."}
          </p>
        </div>
      </div>

      <div className="performance-details-card performance-comments-card">
        <h2>Manager Comments</h2>
        <p>{evaluation.comments || "No additional comments."}</p>
      </div>
    </div>
  );
}

export default PerformanceDetails;