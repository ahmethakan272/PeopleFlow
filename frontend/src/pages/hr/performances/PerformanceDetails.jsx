import { useNavigate, useParams } from "react-router-dom";
import { getPerformanceById } from "./performanceData";
import { useEffect, useState } from "react";
import "./PerformanceDetails.css";

function PerformanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [performance, setPerformance] = useState(null);

  useEffect(() => {
    setPerformance(getPerformanceById(id));
  }, [id]);

  if (!performance) {
    return (
      <div className="performance-details-page">
        <h2>Performance evaluation not found.</h2>
        <button onClick={() => navigate("/hr/performances")}>
          Back to Performances
        </button>
      </div>
    );
  }

  const score = Number(performance.score || 0);

  return (
    <div className="performance-details-page">
      <div className="performance-details-header">
        <div>
          <h1>Performance Details</h1>
          <p>Evaluation ID: {performance.id}</p>
        </div>

        <div className="performance-details-actions">
          <button
            className="performance-back-btn"
            onClick={() => navigate("/hr/performances")}
          >
            Back
          </button>

          <button
            className="performance-edit-btn"
            onClick={() =>
              navigate(`/hr/performances/${performance.id}/edit`)
            }
          >
            Edit Evaluation
          </button>
        </div>
      </div>

      <div className="performance-details-summary">
        <div>
          <span>Employee</span>
          <strong>{performance.employeeName}</strong>
        </div>

        <div>
          <span>Score</span>
          <strong>{score}/100</strong>
        </div>

        <div>
          <span>Rating</span>
          <strong>{performance.rating || "Not Rated"}</strong>
        </div>

        <div>
          <span>Status</span>
          <strong>{performance.status}</strong>
        </div>
      </div>

      <section className="performance-details-card">
        <h2>Employee Information</h2>

        <div className="performance-details-grid">
          <div><span>Employee ID</span><strong>{performance.employeeId}</strong></div>
          <div><span>Full Name</span><strong>{performance.employeeName}</strong></div>
          <div><span>Department</span><strong>{performance.department}</strong></div>
          <div><span>Position</span><strong>{performance.position}</strong></div>
        </div>
      </section>

      <section className="performance-details-card">
        <h2>Evaluation Information</h2>

        <div className="performance-details-grid">
          <div><span>Reviewer</span><strong>{performance.reviewer}</strong></div>
          <div><span>Review Period</span><strong>{performance.reviewPeriod}</strong></div>
          <div><span>Review Date</span><strong>{performance.reviewDate}</strong></div>
          <div><span>Score</span><strong>{score}/100</strong></div>
          <div><span>Rating</span><strong>{performance.rating || "Not Rated"}</strong></div>
          <div><span>Status</span><strong>{performance.status}</strong></div>
        </div>
      </section>

      <section className="performance-details-card">
        <h2>Performance Feedback</h2>

        <div className="performance-feedback-item">
          <span>Goals</span>
          <p>{performance.goals || "No goals added."}</p>
        </div>

        <div className="performance-feedback-item">
          <span>Achievements</span>
          <p>{performance.achievements || "No achievements added."}</p>
        </div>

        <div className="performance-feedback-item">
          <span>Strengths</span>
          <p>{performance.strengths || "No strengths added."}</p>
        </div>

        <div className="performance-feedback-item">
          <span>Areas for Improvement</span>
          <p>{performance.improvements || "No improvement notes added."}</p>
        </div>

        <div className="performance-feedback-item">
          <span>Additional Comments</span>
          <p>{performance.comments || "No additional comments."}</p>
        </div>
      </section>
    </div>
  );
}

export default PerformanceDetails;