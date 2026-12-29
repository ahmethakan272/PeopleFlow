import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./MyPerformances.css";

function MyPerformance() {
  const navigate = useNavigate();

  const [evaluations, setEvaluations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/performance-evaluations/my");
        setEvaluations(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Performance evaluations could not be loaded:", err);
        setError("Performance evaluations could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluations();
  }, []);

  const filteredEvaluations = evaluations.filter((evaluation) => {
    const search = searchTerm.toLowerCase();

    return (
      String(evaluation.evaluationPeriod || "").toLowerCase().includes(search) ||
      String(evaluation.evaluatorName || "").toLowerCase().includes(search) ||
      String(evaluation.evaluationDate || "").toLowerCase().includes(search)
    );
  });

  const completedEvaluations = evaluations.length;

  const scoredEvaluations = evaluations.filter(
    (evaluation) => evaluation.averageScore != null
  );

  const averageScore =
    scoredEvaluations.length > 0
      ? scoredEvaluations.reduce(
          (total, evaluation) => total + Number(evaluation.averageScore),
          0
        ) / scoredEvaluations.length
      : 0;

  const latestEvaluation = [...evaluations].sort((a, b) =>
    String(b.evaluationDate || "").localeCompare(
      String(a.evaluationDate || "")
    )
  )[0];

  const getScoreClass = (score) => {
    if (score >= 8) return "score-good";
    if (score >= 6) return "score-average";
    return "score-low";
  };

  return (
    <div className="my-performance-page">
      <div className="performance-header">
        <div>
          <h1>My Performance</h1>
          <p>View your performance evaluations and feedback.</p>
        </div>
      </div>

      <div className="performance-stats">
        <div className="performance-stat-card">
          <span>Total Evaluations</span>
          <h2>{evaluations.length}</h2>
        </div>

        <div className="performance-stat-card">
          <span>Completed Evaluations</span>
          <h2>{completedEvaluations}</h2>
        </div>

        <div className="performance-stat-card">
          <span>Average Score</span>
          <h2>{averageScore.toFixed(2)}/10</h2>
        </div>

        <div className="performance-stat-card">
          <span>Latest Score</span>
          <h2>
            {latestEvaluation?.averageScore != null
              ? `${Number(latestEvaluation.averageScore).toFixed(2)}/10`
              : "0/10"}
          </h2>
        </div>
      </div>

      <div className="performance-content">
        <div className="performance-list-header">
          <h2>Performance History</h2>

          <input
            type="text"
            placeholder="Search evaluations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="performance-empty">Loading evaluations...</div>
        ) : error ? (
          <div className="performance-empty">{error}</div>
        ) : filteredEvaluations.length === 0 ? (
          <div className="performance-empty">
            No performance evaluations found.
          </div>
        ) : (
          <div className="performance-table-wrapper">
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Review Period</th>
                  <th>Review Date</th>
                  <th>Reviewer</th>
                  <th>Overall Score</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEvaluations.map((evaluation) => (
                  <tr key={evaluation.id}>
                    <td>{evaluation.evaluationPeriod || "-"}</td>
                    <td>{evaluation.evaluationDate || "-"}</td>
                    <td>{evaluation.evaluatorName || "-"}</td>
                    <td>
                      {evaluation.averageScore != null ? (
                        <span
                          className={`performance-score ${getScoreClass(
                            Number(evaluation.averageScore)
                          )}`}
                        >
                          {Number(evaluation.averageScore).toFixed(2)}/10
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      <button
                        className="performance-view-button"
                        onClick={() =>
                          navigate(
                            `/employee/my-performances/${evaluation.id}`
                          )
                        }
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPerformance;