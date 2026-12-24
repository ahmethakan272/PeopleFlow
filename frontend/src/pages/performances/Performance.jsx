import "./Performance.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  Star,
  Plus,
  Download,
} from "lucide-react";
import api from "../../api/axios";

const PAGE_SIZE = 10;

const periodLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  SEMI_ANNUALLY: "Semi Annually",
  ANNUALLY: "Annually",
};

function getInitials(name) {
  if (!name) return "NA";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function Performance() {
  const [evaluations, setEvaluations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [periodFilter, setPeriodFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/performance-evaluations");
        setEvaluations(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to fetch performance evaluations:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load performance evaluations."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluations();
  }, []);

  const filteredEvaluations = useMemo(() => {
    return evaluations.filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !search ||
        String(item.id ?? "").includes(search) ||
        `PER-${new Date().getFullYear()}-${String(item.id ?? "").padStart(3, "0")}`
          .toLowerCase()
          .includes(search) ||
        (item.employeeName || "").toLowerCase().includes(search) ||
        (item.employeeNumber || "").toLowerCase().includes(search) ||
        (item.evaluatorName || "").toLowerCase().includes(search);

      const matchesPeriod =
        periodFilter === "all" || item.evaluationPeriod === periodFilter;

      return matchesSearch && matchesPeriod;
    });
  }, [evaluations, searchTerm, periodFilter]);

  const totalEvaluations = evaluations.length;

  const averageScore = useMemo(() => {
    const scoredEvaluations = evaluations.filter(
      (item) => item.averageScore !== null && item.averageScore !== undefined
    );

    if (scoredEvaluations.length === 0) return "0.0";

    const total = scoredEvaluations.reduce(
      (sum, item) => sum + Number(item.averageScore),
      0
    );

    return (total / scoredEvaluations.length).toFixed(1);
  }, [evaluations]);

  const completedEvaluations = evaluations.filter(
    (item) =>
      item.averageScore !== null && item.averageScore !== undefined
  ).length;

  const pendingEvaluations = totalEvaluations - completedEvaluations;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEvaluations.length / PAGE_SIZE)
  );

  const paginatedEvaluations = filteredEvaluations.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, periodFilter]);

  const exportCSV = () => {
    if (filteredEvaluations.length === 0) return;

    const headers = [
      "Evaluation ID",
      "Employee",
      "Employee Number",
      "Evaluator",
      "Period",
      "Average Score",
      "Evaluation Date",
      "Period Start",
      "Period End",
    ];

    const rows = filteredEvaluations.map((item) => [
      `PER-${new Date().getFullYear()}-${String(item.id).padStart(3, "0")}`,
      item.employeeName || "",
      item.employeeNumber || "",
      item.evaluatorName || "",
      periodLabels[item.evaluationPeriod] || item.evaluationPeriod || "",
      item.averageScore ?? "",
      item.evaluationDate || "",
      item.periodStartDate || "",
      item.periodEndDate || "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "performance-evaluations.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="performance-main">
        <Topbar
          title="Performance Management"
          subtitle="Monitor and manage employee performance"
        />

        <div className="performance-content">
          <div className="performance-heading">
            <div>
              <h1>Performance Evaluations</h1>
              <p>Review employee performance and evaluation records.</p>
            </div>

            <Link to="/performance/new" className="performance-create-btn">
              <Plus size={17} />
              Create Evaluation
            </Link>
          </div>

          <div className="performance-stats">
            <div className="performance-stat-card">
              <div className="performance-stat-icon blue">
                <ClipboardList size={21} />
              </div>
              <div>
                <span>Total Evaluations</span>
                <h2>{totalEvaluations}</h2>
                <small>All evaluation records</small>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Evaluated</span>
                <h2>{completedEvaluations}</h2>
                <small>Records with an average score</small>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <span>Without Score</span>
                <h2>{pendingEvaluations}</h2>
                <small>Records without an average score</small>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon purple">
                <Star size={21} />
              </div>
              <div>
                <span>Average Score</span>
                <h2>{averageScore}/10</h2>
                <small>Across all evaluations</small>
              </div>
            </div>
          </div>

          <div className="performance-table-card">
            <div className="performance-table-header">
              <div>
                <h3>Evaluation Records</h3>
                <p>Employee performance evaluation history</p>
              </div>

              <button
                className="performance-export-btn"
                onClick={exportCSV}
                disabled={filteredEvaluations.length === 0}
              >
                <Download size={16} />
                Export Report
              </button>
            </div>

            <div className="performance-filters">
              <input
                type="text"
                placeholder="Search employee or evaluation ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={periodFilter}
                onChange={(e) => setPeriodFilter(e.target.value)}
              >
                <option value="all">All Periods</option>
                <option value="MONTHLY">Monthly</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="SEMI_ANNUALLY">Semi Annually</option>
                <option value="ANNUALLY">Annually</option>
              </select>
            </div>

            <div className="performance-table-wrapper">
              <table className="performance-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMPLOYEE NUMBER</th>
                    <th>EVALUATOR</th>
                    <th>PERIOD</th>
                    <th>SCORE</th>
                    <th>EVALUATION DATE</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center" }}>
                        Loading evaluations...
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td
                        colSpan="7"
                        style={{ textAlign: "center", color: "#dc2626" }}
                      >
                        {error}
                      </td>
                    </tr>
                  ) : paginatedEvaluations.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center" }}>
                        No performance evaluations found.
                      </td>
                    </tr>
                  ) : (
                    paginatedEvaluations.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="performance-employee">
                            <div className="employee-avatar">
                              {getInitials(item.employeeName)}
                            </div>
                            <div>
                              <strong>{item.employeeName || "Unknown"}</strong>
                              <span>
                                {item.employeeNumber || "No employee number"}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>{item.employeeNumber || "—"}</td>

                        <td>{item.evaluatorName || "—"}</td>

                        <td>
                          {periodLabels[item.evaluationPeriod] ||
                            item.evaluationPeriod ||
                            "—"}
                        </td>

                        <td>
                          {item.averageScore !== null &&
                          item.averageScore !== undefined ? (
                            <span className="performance-score">
                              ★ {Number(item.averageScore).toFixed(1)}/10
                            </span>
                          ) : (
                            <span className="no-score">—</span>
                          )}
                        </td>

                        <td>{formatDate(item.evaluationDate)}</td>

                        <td>
                          <Link
                            to={`/performance/${item.id}`}
                            className="performance-view-btn"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="performance-pagination">
              <span>
                Showing{" "}
                {filteredEvaluations.length === 0
                  ? 0
                  : (currentPage - 1) * PAGE_SIZE + 1}{" "}
                to {Math.min(currentPage * PAGE_SIZE, filteredEvaluations.length)}{" "}
                of {filteredEvaluations.length} evaluations
              </span>

              <div>
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1)
                  .slice(
                    Math.max(0, currentPage - 2),
                    Math.max(3, currentPage + 1)
                  )
                  .map((page) => (
                    <button
                      key={page}
                      className={currentPage === page ? "current-page" : ""}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Performance;