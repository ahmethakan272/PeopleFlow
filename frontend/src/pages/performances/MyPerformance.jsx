
import "./MyPerformance.css";
import { useEffect, useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import {
  Star,
  CheckCircle2,
  Award,
} from "lucide-react";

function MyPerformance() {
  const [evaluations, setEvaluations] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedYear, setSelectedYear] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const evaluationsPerPage = 10;

  useEffect(() => {
    const fetchMyEvaluations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/performance-evaluations/my");

        const data = Array.isArray(response.data) ? response.data : [];
        const sortedData = [...data].sort(
          (a, b) =>
            new Date(b.evaluationDate) - new Date(a.evaluationDate)
        );

        setEvaluations(sortedData);
      } catch (err) {
        console.error("Failed to fetch my performance evaluations:", err);
        setError(
          err.response?.data?.message ||
          "Performance evaluations could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyEvaluations();
  }, []);

  const availableYears = [
    ...new Set(
      evaluations
        .map((evaluation) =>
          evaluation.evaluationDate
            ? new Date(evaluation.evaluationDate).getFullYear().toString()
            : null
        )
        .filter(Boolean)
    ),
  ].sort((a, b) => Number(b) - Number(a));

  const filteredEvaluations = evaluations.filter((evaluation) => {
    if (selectedYear === "all") return true;

    return (
      evaluation.evaluationDate &&
      new Date(evaluation.evaluationDate).getFullYear().toString() ===
      selectedYear
    );
  });

  const completedEvaluations = filteredEvaluations.filter(
    (evaluation) => evaluation.averageScore != null
  );

  const averageScore =
    completedEvaluations.length > 0
      ? completedEvaluations.reduce(
        (total, evaluation) => total + Number(evaluation.averageScore),
        0
      ) / completedEvaluations.length
      : null;

  const latestEvaluation = filteredEvaluations[0];

  const totalPages = Math.ceil(
    filteredEvaluations.length / evaluationsPerPage
  );

  const startIndex = (currentPage - 1) * evaluationsPerPage;

  const paginatedEvaluations = filteredEvaluations.slice(
    startIndex,
    startIndex + evaluationsPerPage
  );

  const startItem =
    filteredEvaluations.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + evaluationsPerPage,
    filteredEvaluations.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatPeriod = (period) => {
    const periods = {
      MONTHLY: "Monthly",
      QUARTERLY: "Quarterly",
      SEMI_ANNUALLY: "Semi Annually",
      ANNUALLY: "Annually",
    };

    return periods[period] || period || "—";
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="my-performance-main">
        <Topbar
          title="My Performance"
          subtitle="View your performance and evaluation history"
        />

        <section className="my-performance-content">
          <div className="my-performance-welcome">
            <div>
              <span>EMPLOYEE PERFORMANCE</span>
              <h1>Your Growth Matters</h1>
              <p>
                Track your achievements, review feedback, and monitor your
                professional development.
              </p>
            </div>

            <div className="my-performance-welcome-icon">
              <Star size={28} />
            </div>
          </div>

          {loading ? (
            <div className="my-performance-info-card">
              Loading your performance evaluations...
            </div>
          ) : error ? (
            <div className="my-performance-info-card">
              {error}
            </div>
          ) : (
            <>
              <div className="my-performance-stats">
                <div className="my-performance-stat-card">
                  <div className="my-performance-stat-icon blue">
                    <Star size={21} />
                  </div>
                  <div>
                    <span>Average Score</span>
                    <h2>
                      {averageScore !== null
                        ? averageScore.toFixed(1)
                        : "—"}
                      <small> / 10</small>
                    </h2>
                    <p>Across your evaluations</p>
                  </div>
                </div>

                <div className="my-performance-stat-card">
                  <div className="my-performance-stat-icon green">
                    <CheckCircle2 size={21} />
                  </div>
                  <div>
                    <span>Evaluations</span>
                    <h2>{filteredEvaluations.length}</h2>
                    <p>Your performance records</p>
                  </div>
                </div>

                <div className="my-performance-stat-card">
                  <div className="my-performance-stat-icon purple">
                    <Award size={21} />
                  </div>
                  <div>
                    <span>Latest Rating</span>
                    <h2>
                      {latestEvaluation?.averageScore != null
                        ? Number(latestEvaluation.averageScore).toFixed(1)
                        : "—"}
                      <small> / 10</small>
                    </h2>
                    <p>
                      {latestEvaluation
                        ? formatDate(latestEvaluation.evaluationDate)
                        : "No evaluation yet"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-performance-section">
                <div className="my-performance-section-header">
                  <div>
                    <h2>Performance History</h2>
                    <p>Your previous performance evaluations</p>
                  </div>

                  <select
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(e.target.value);
                      setCurrentPage(1);
                    }}
                  >
                    <option value="all">All Years</option>
                    {availableYears.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="my-performance-table-wrapper">
                  <table className="my-performance-table">
                    <thead>
                      <tr>
                        <th>Evaluation ID</th>
                        <th>Review Period</th>
                        <th>Reviewer</th>
                        <th>Review Date</th>
                        <th>Score</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {paginatedEvaluations.length > 0 ? (
                        paginatedEvaluations.map((evaluation) => (
                          <tr key={evaluation.id}>
                            <td>{evaluation.id}</td>
                            <td>
                              {formatPeriod(evaluation.evaluationPeriod)}
                            </td>
                            <td>{evaluation.evaluatorName || "—"}</td>
                            <td>{formatDate(evaluation.evaluationDate)}</td>
                            <td>
                              {evaluation.averageScore != null
                                ? `${Number(evaluation.averageScore).toFixed(1)} / 10`
                                : "—"}
                            </td>
                            <td>
                              <span className="my-performance-status completed">
                                Recorded
                              </span>
                            </td>
                            <td>
                              <Link
                                to={`/my-performance/${evaluation.id}`}
                                className="my-performance-view-btn"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7">
                            No performance evaluations found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {filteredEvaluations.length > 0 && (
                  <div className="my-performance-pagination">
                    <span>
                      Showing {startItem}-{endItem} of{" "}
                      {filteredEvaluations.length} evaluations
                    </span>

                    <div className="pagination-controls">
                      <button
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>

                      {Array.from({ length: totalPages }, (_, index) => (
                        <button
                          key={index + 1}
                          className={
                            currentPage === index + 1 ? "active" : ""
                          }
                          onClick={() => goToPage(index + 1)}
                        >
                          {index + 1}
                        </button>
                      ))}

                      <button
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={
                          currentPage === totalPages || totalPages === 0
                        }
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="my-performance-bottom-grid">
                <div className="my-performance-info-card">
                  <h3>Strengths & Achievements</h3>
                  <p>
                    {latestEvaluation?.strengths ||
                      "No strengths or achievements recorded yet."}
                  </p>
                </div>

                <div className="my-performance-info-card">
                  <h3>Areas for Improvement</h3>
                  <p>
                    {latestEvaluation?.areasForImprovement ||
                      "No improvement areas recorded yet."}
                  </p>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default MyPerformance;
