import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./PerformanceDetails.css";

function PerformanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluation = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/performance-evaluations/my/${id}`);
        setEvaluation(response.data);
      } catch (err) {
        console.error("Performance evaluation could not be loaded:", err);
        setError("The requested performance evaluation could not be found.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluation();
  }, [id]);

  if (loading) {
    return (
      <div className="performance-details-page">
        <div className="performance-details-not-found">
          <p>Loading performance evaluation...</p>
        </div>
      </div>
    );
  }

  if (error || !evaluation) {
    return (
      <div className="performance-details-page">
        <div className="performance-details-not-found">
          <h2>Evaluation Not Found</h2>
          <p>{error || "The requested performance evaluation could not be found."}</p>
          <button onClick={() => navigate("/employee/my-performances")}>
            Back to Performance
          </button>
        </div>
      </div>
    );
  }

  const scoreItems = [
    { label: "Productivity", score: evaluation.productivityScore },
    { label: "Work Quality", score: evaluation.workQualityScore },
    { label: "Teamwork", score: evaluation.teamworkScore },
    { label: "Communication", score: evaluation.communicationScore },
    { label: "Responsibility", score: evaluation.responsibilityScore },
    { label: "Problem Solving", score: evaluation.problemSolvingScore },
    { label: "Discipline", score: evaluation.disciplineScore },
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
      </div>

      <div className="performance-overview-card">
        <div>
          <span className="performance-overview-label">Review Period</span>
          <h2>{evaluation.evaluationPeriod || "-"}</h2>
        </div>

        <div>
          <span className="performance-overview-label">Review Date</span>
          <h2>{evaluation.evaluationDate || "-"}</h2>
        </div>

        <div>
          <span className="performance-overview-label">Reviewer</span>
          <h2>{evaluation.evaluatorName || "-"}</h2>
        </div>

        <div className="performance-overall-score">
          <span className="performance-overview-label">Overall Score</span>
          <h2>
            {evaluation.averageScore != null
              ? `${Number(evaluation.averageScore).toFixed(2)}/10`
              : "-"}
          </h2>
        </div>
      </div>

      <div className="performance-details-card">
        <h2>Performance Breakdown</h2>

        <div className="performance-score-list">
          {scoreItems.map((item) => (
            <div className="performance-score-item" key={item.label}>
              <div className="performance-score-heading">
                <span>{item.label}</span>
                <strong>
                  {item.score != null ? `${item.score}/10` : "-"}
                </strong>
              </div>

              <div className="performance-progress-track">
                <div
                  className="performance-progress-fill"
                  style={{
                    width: `${
                      item.score != null
                        ? Math.min(Math.max(Number(item.score), 0), 10) * 10
                        : 0
                    }%`,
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
            {evaluation.areasForImprovement ||
              "No improvement areas provided."}
          </p>
        </div>
      </div>

      <div className="performance-details-card performance-comments-card">
        <h2>Manager Comments</h2>
        <p>{evaluation.comment || "No additional comments."}</p>
      </div>
    </div>
  );
}

export default PerformanceDetails;