import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getEvaluations,
  getPerformanceStats,
} from "./performanceData";
import "./MyPerformances.css";

function MyPerformance() {
  const navigate = useNavigate();

  const [evaluations, setEvaluations] = useState([]);
  const [stats, setStats] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setEvaluations(getEvaluations());
    setStats(getPerformanceStats());
  }, []);

  const filteredEvaluations = evaluations.filter((evaluation) => {
    const search = searchTerm.toLowerCase();

    return (
      evaluation.reviewPeriod.toLowerCase().includes(search) ||
      evaluation.reviewer.toLowerCase().includes(search) ||
      evaluation.status.toLowerCase().includes(search)
    );
  });

  const getScoreClass = (score) => {
    if (score >= 4) return "score-good";
    if (score >= 3) return "score-average";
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
          <h2>{stats.totalEvaluations || 0}</h2>
        </div>

        <div className="performance-stat-card">
          <span>Completed Evaluations</span>
          <h2>{stats.completedEvaluations || 0}</h2>
        </div>

        <div className="performance-stat-card">
          <span>Average Score</span>
          <h2>{stats.averageScore || 0}/5</h2>
        </div>

        <div className="performance-stat-card">
          <span>Latest Score</span>
          <h2>{stats.latestScore || 0}/5</h2>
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

        {filteredEvaluations.length === 0 ? (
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
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEvaluations.map((evaluation) => (
                  <tr key={evaluation.id}>
                    <td>{evaluation.reviewPeriod}</td>
                    <td>{evaluation.reviewDate}</td>
                    <td>{evaluation.reviewer}</td>
                    <td>
                      <span
                        className={`performance-score ${getScoreClass(
                          evaluation.overallScore
                        )}`}
                      >
                        {evaluation.overallScore}/5
                      </span>
                    </td>
                    <td>
                      <span className="performance-status">
                        {evaluation.status}
                      </span>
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