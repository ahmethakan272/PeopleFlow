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

        const response = await api.get(`/performance-evaluations/${id}`);
        setEvaluation(response.data);
      } catch (err) {
        console.error("Failed to load performance evaluation:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load performance evaluation."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluation();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatDateTime = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-GB");
  };

  const formatPeriod = (period) => {
    if (!period) return "-";

    return period
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (loading) {
    return (
      <div className="performance-details-page">
        <p>Loading performance details...</p>
      </div>
    );
  }

  if (error || !evaluation) {
    return (
      <div className="performance-details-page">
        <h2>{error || "Evaluation not found."}</h2>
        <button
          className="performance-back-button"
          onClick={() => navigate("/manager/performances")}
        >
          Back to Performance
        </button>
      </div>
    );
  }

  const scoreFields = [
    ["Productivity", evaluation.productivityScore],
    ["Work Quality", evaluation.workQualityScore],
    ["Teamwork", evaluation.teamworkScore],
    ["Communication", evaluation.communicationScore],
    ["Responsibility", evaluation.responsibilityScore],
    ["Problem Solving", evaluation.problemSolvingScore],
    ["Discipline", evaluation.disciplineScore],
  ];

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
            <h2>{evaluation.employeeName || "Employee"}</h2>
            <span>
              {evaluation.employeeNumber || `Employee ID: ${evaluation.employeeId}`}
            </span>
          </div>

          <span className="performance-status completed">
            Evaluated
          </span>
        </div>

        <h3>Employee & Evaluation Information</h3>

        <div className="performance-details-grid">
          <div>
            <span>Employee ID</span>
            <strong>{evaluation.employeeId ?? "-"}</strong>
          </div>

          <div>
            <span>Employee Number</span>
            <strong>{evaluation.employeeNumber || "-"}</strong>
          </div>

          <div>
            <span>Evaluation Period</span>
            <strong>{formatPeriod(evaluation.evaluationPeriod)}</strong>
          </div>

          <div>
            <span>Evaluation Date</span>
            <strong>{formatDate(evaluation.evaluationDate)}</strong>
          </div>

          <div>
            <span>Period Start Date</span>
            <strong>{formatDate(evaluation.periodStartDate)}</strong>
          </div>

          <div>
            <span>Period End Date</span>
            <strong>{formatDate(evaluation.periodEndDate)}</strong>
          </div>

          <div>
            <span>Average Score</span>
            <strong>
              {evaluation.averageScore != null
                ? `${Number(evaluation.averageScore).toFixed(2)} / 10`
                : "-"}
            </strong>
          </div>

          <div>
            <span>Evaluation ID</span>
            <strong>{evaluation.id}</strong>
          </div>
        </div>

        <div className="performance-feedback">
          <h3>Performance Scores</h3>

          <div className="performance-details-grid">
            {scoreFields.map(([label, score]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{score != null ? `${score} / 10` : "-"}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="performance-feedback">
          <h3>Evaluator Information</h3>

          <div className="performance-details-grid">
            <div>
              <span>Evaluator</span>
              <strong>{evaluation.evaluatorName || "-"}</strong>
            </div>

            <div>
              <span>Evaluator ID</span>
              <strong>{evaluation.evaluatorId ?? "-"}</strong>
            </div>

            <div>
              <span>Evaluator Number</span>
              <strong>{evaluation.evaluatorNumber || "-"}</strong>
            </div>
          </div>
        </div>

        <div className="performance-feedback">
          <div>
            <h3>Strengths</h3>
            <p>{evaluation.strengths || "No information provided."}</p>
          </div>

          <div>
            <h3>Areas for Improvement</h3>
            <p>
              {evaluation.areasForImprovement ||
                "No information provided."}
            </p>
          </div>

          <div>
            <h3>Comments</h3>
            <p>{evaluation.comment || "No comments provided."}</p>
          </div>
        </div>

        <div className="performance-details-grid">
          <div>
            <span>Created At</span>
            <strong>{formatDateTime(evaluation.createdAt)}</strong>
          </div>

          <div>
            <span>Last Updated</span>
            <strong>{formatDateTime(evaluation.updatedAt)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDetails;
