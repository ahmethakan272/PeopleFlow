import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Star } from "lucide-react";
import api from "../../../api/axios";
import "./PerformanceDetails.css";

const periodLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  SEMI_ANNUALLY: "Semi-annually",
  ANNUALLY: "Annually",
};

const scoreFields = [
  { name: "productivityScore", label: "Productivity" },
  { name: "workQualityScore", label: "Work Quality" },
  { name: "teamworkScore", label: "Teamwork" },
  { name: "communicationScore", label: "Communication" },
  { name: "responsibilityScore", label: "Responsibility" },
  { name: "problemSolvingScore", label: "Problem Solving" },
  { name: "disciplineScore", label: "Discipline" },
];

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString();
};

function PerformanceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluation = async () => {
      try {
        const response = await api.get(`/performance-evaluations/${id}`);
        setEvaluation(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Performance evaluation could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluation();
  }, [id]);

  if (loading) {
    return (
      <div className="performance-details-page">
        <p>Loading evaluation...</p>
      </div>
    );
  }

  if (!evaluation) {
    return (
      <div className="performance-details-page">
        <p>{error || "Performance evaluation not found."}</p>
        <button
          className="performance-back-btn"
          onClick={() => navigate("/admin/performances")}
        >
          <ArrowLeft size={17} />
          Back to Evaluations
        </button>
      </div>
    );
  }

  return (
    <div className="performance-details-page">
      <div className="performance-details-header">
        <div>
          <h1>Evaluation Details</h1>
          <p>View complete employee performance information.</p>
        </div>

        <div className="performance-details-actions">
          <button
            className="performance-back-btn"
            onClick={() => navigate("/admin/performances")}
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button
            className="performance-edit-btn"
            onClick={() => navigate(`/admin/performances/${id}/edit`)}
          >
            <Pencil size={16} />
            Edit
          </button>
        </div>
      </div>

      <div className="performance-details-card">
        <div className="performance-details-title">
          <div>
            <h2>{evaluation.employeeName || "Unknown Employee"}</h2>
            <p>Employee No: {evaluation.employeeNumber || "-"}</p>
          </div>

          <div className="performance-details-score">
            <Star size={20} fill="currentColor" />
            <strong>
              {evaluation.averageScore != null
                ? `${Number(evaluation.averageScore).toFixed(1)} / 10`
                : "-"}
            </strong>
          </div>
        </div>

        <div className="performance-details-grid">
          <div className="performance-detail-item">
            <span>Employee</span>
            <strong>{evaluation.employeeName || "-"}</strong>
          </div>

          <div className="performance-detail-item">
            <span>Employee Number</span>
            <strong>{evaluation.employeeNumber || "-"}</strong>
          </div>

          <div className="performance-detail-item">
            <span>Evaluator</span>
            <strong>{evaluation.evaluatorName || "-"}</strong>
          </div>

          <div className="performance-detail-item">
            <span>Evaluator Number</span>
            <strong>{evaluation.evaluatorNumber || "-"}</strong>
          </div>

          <div className="performance-detail-item">
            <span>Evaluation Period</span>
            <strong>
              {periodLabels[evaluation.evaluationPeriod] ||
                evaluation.evaluationPeriod}
            </strong>
          </div>

          <div className="performance-detail-item">
            <span>Evaluation Date</span>
            <strong>{formatDate(evaluation.evaluationDate)}</strong>
          </div>

          <div className="performance-detail-item">
            <span>Period Start Date</span>
            <strong>{formatDate(evaluation.periodStartDate)}</strong>
          </div>

          <div className="performance-detail-item">
            <span>Period End Date</span>
            <strong>{formatDate(evaluation.periodEndDate)}</strong>
          </div>

          {scoreFields.map((field) => (
            <div className="performance-detail-item" key={field.name}>
              <span>{field.label}</span>
              <strong>{evaluation[field.name]} / 10</strong>
            </div>
          ))}

          <div className="performance-detail-item full">
            <span>Comment</span>
            <p>{evaluation.comment || "No comment provided."}</p>
          </div>

          <div className="performance-detail-item full">
            <span>Strengths</span>
            <p>{evaluation.strengths || "No strengths provided."}</p>
          </div>

          <div className="performance-detail-item full">
            <span>Areas for Improvement</span>
            <p>
              {evaluation.areasForImprovement ||
                "No improvement areas provided."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDetails;
