import "./PerformanceDetails.css";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

const criteria = [
  { name: "Productivity", field: "productivityScore" },
  { name: "Work Quality", field: "workQualityScore" },
  { name: "Teamwork", field: "teamworkScore" },
  { name: "Communication", field: "communicationScore" },
  { name: "Responsibility", field: "responsibilityScore" },
  { name: "Problem Solving", field: "problemSolvingScore" },
  { name: "Discipline", field: "disciplineScore" },
];

function MyPerformanceDetails() {
  const { id } = useParams();

  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluation = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/performance-evaluations/my/${id}`
        );

        setEvaluation(response.data);
      } catch (err) {
        console.error("Failed to fetch evaluation:", err);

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

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(
      date.length === 10 ? `${date}T00:00:00` : date
    ).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatPeriod = (period) => {
    const periods = {
      MONTHLY: "Monthly",
      QUARTERLY: "Quarterly",
      SEMI_ANNUALLY: "Semi Annually",
      ANNUALLY: "Annually",
    };

    return periods[period] || period || "-";
  };

  const getScoreDescription = (score) => {
    if (score >= 9) return "Excellent performance";
    if (score >= 7) return "Good performance";
    if (score >= 5) return "Average performance";
    if (score >= 3) return "Needs improvement";
    return "Poor performance";
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="performance-details-main">
          <Topbar
            title="My Performance Details"
            subtitle="Review your performance evaluation"
          />
          <section className="performance-details-content">
            <p>Loading performance evaluation...</p>
          </section>
        </main>
      </div>
    );
  }

  if (!evaluation) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="performance-details-main">
          <Topbar
            title="My Performance Details"
            subtitle="Review your performance evaluation"
          />
          <section className="performance-details-content">
            <p role="alert" style={{ color: "#dc2626" }}>
              {error || "Performance evaluation not found."}
            </p>

            <Link
              to="/my-performance"
              className="performance-details-back"
            >
              Back to My Performance
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const averageScore = Number(evaluation.averageScore || 0);

  const employeeInitials = (evaluation.employeeName || "E")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="performance-details-main">
        <Topbar
          title="My Performance Details"
          subtitle="Review your performance evaluation"
        />

        <section className="performance-details-content">
          <div className="performance-details-top-actions">
            <div className="performance-details-breadcrumb">
              <Link to="/my-performance">My Performance</Link>
              <span>/</span>
              <strong>Evaluation Details</strong>
            </div>

            <Link
              to="/my-performance"
              className="performance-details-back-top"
            >
              <ArrowLeft size={16} />
              Back to My Performance
            </Link>
          </div>

          <div className="performance-details-heading">
            <div>
              <h1>My Evaluation Details</h1>
              <p>
                Evaluation ID: EVAL-
                {evaluation.evaluationDate
                  ? new Date(evaluation.evaluationDate).getFullYear()
                  : "N/A"}
                -{String(evaluation.id).padStart(3, "0")}
              </p>
            </div>

            <span className="performance-details-completed">
              Completed
            </span>
          </div>

          <div className="performance-details-employee-card">
            <div className="performance-details-employee-avatar">
              {employeeInitials}
            </div>

            <div className="performance-details-employee-info">
              <h2>{evaluation.employeeName || "My Profile"}</h2>
              <p>My Performance Evaluation</p>
              <span>
                Employee ID:{" "}
                {evaluation.employeeNumber || evaluation.employeeId || "-"}
              </span>
            </div>

            <div className="performance-details-period">
              <span>Review Period</span>
              <strong>
                {formatPeriod(evaluation.evaluationPeriod)}
              </strong>
              <small>
                {formatDate(evaluation.periodStartDate)} -{" "}
                {formatDate(evaluation.periodEndDate)}
              </small>
            </div>
          </div>

          <div className="performance-details-stats">
            <div className="performance-details-stat">
              <span>Overall Score</span>
              <h2>
                {averageScore.toFixed(2)} <small>/ 10</small>
              </h2>
              <p>{getScoreDescription(averageScore)}</p>
            </div>

            <div className="performance-details-stat">
              <span>Review Date</span>
              <h2>{formatDate(evaluation.evaluationDate)}</h2>
              <p>Evaluation date</p>
            </div>

            <div className="performance-details-stat">
              <span>Reviewer</span>
              <h2>{evaluation.evaluatorName || "-"}</h2>
              <p>
                Reviewer ID:{" "}
                {evaluation.evaluatorNumber || evaluation.evaluatorId || "-"}
              </p>
            </div>

            <div className="performance-details-stat">
              <span>Evaluation Type</span>
              <h2>{formatPeriod(evaluation.evaluationPeriod)}</h2>
              <p>Performance review</p>
            </div>
          </div>

          <div className="performance-details-section">
            <div className="performance-details-section-heading">
              <h2>Performance Criteria</h2>
              <p>Your detailed performance scores</p>
            </div>

            <div className="performance-details-criteria">
              {criteria.map((item) => {
                const score = Number(evaluation[item.field] || 0);

                return (
                  <div
                    className="performance-details-criterion"
                    key={item.field}
                  >
                    <div className="performance-details-criterion-top">
                      <strong>{item.name}</strong>
                      <span>{score} / 10</span>
                    </div>

                    <div className="performance-details-progress">
                      <div
                        style={{
                          width: `${
                            Math.min(Math.max(score, 0), 10) * 10
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="performance-details-bottom-grid">
            <div className="performance-details-feedback">
              <h3>Strengths & Achievements</h3>
              <p>
                {evaluation.strengths ||
                  "No strengths or achievements provided."}
              </p>
            </div>

            <div className="performance-details-feedback">
              <h3>Areas for Improvement</h3>
              <p>
                {evaluation.areasForImprovement ||
                  "No improvement areas provided."}
              </p>
            </div>
          </div>

          <div className="performance-details-reviewer-comment">
            <h3>Overall Reviewer Feedback</h3>
            <p>
              {evaluation.comment || "No reviewer comments provided."}
            </p>
            <span>{evaluation.evaluatorName || "Reviewer"}</span>
          </div>

          <div className="performance-details-actions">
            <Link
              to="/my-performance"
              className="performance-details-back"
            >
              Back
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MyPerformanceDetails;