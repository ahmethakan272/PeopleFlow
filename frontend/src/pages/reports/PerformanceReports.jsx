import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { Link } from "react-router-dom";
import "./PerformanceReports.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  Download,
  Star,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import api from "../../api/axios";

const ratingColors = ["#10B981", "#2563EB", "#F59E0B", "#EF4444"];

const getArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}`.slice(0, 10)).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

function PerformanceReports() {
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [currentPage, setCurrentPage] = useState(1);

  const evaluationsPerPage = 10;

  const [evaluations, setEvaluations] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPerformanceReports = async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        api.get("/performance-evaluations"),
        api.get("/employees"),
        api.get("/departments"),
      ]);

      const [evaluationResult, employeeResult, departmentResult] = results;

      let failedCount = 0;

      if (evaluationResult.status === "fulfilled") {
        setEvaluations(getArray(evaluationResult.value.data));
      } else {
        failedCount++;
      }

      if (employeeResult.status === "fulfilled") {
        setEmployees(getArray(employeeResult.value.data));
      } else {
        failedCount++;
      }

      if (departmentResult.status === "fulfilled") {
        setDepartments(getArray(departmentResult.value.data));
      } else {
        failedCount++;
      }

      if (failedCount === 3) {
        setError("Performance reports could not be loaded. Please check your connection and permissions.");
      } else if (failedCount > 0) {
        setError("Some report data could not be loaded. Check your account permissions.");
      }

      setLoading(false);
    };

    fetchPerformanceReports();
  }, []);

  const getEmployee = (employeeId) =>
    employees.find(
      (employee) => Number(employee.id) === Number(employeeId)
    );

  const getDepartmentName = (employeeId) => {
    const employee = getEmployee(employeeId);

    if (!employee?.departmentId) return "Unassigned";

    const department = departments.find(
      (item) => Number(item.id) === Number(employee.departmentId)
    );

    return department?.name || "Unassigned";
  };

  const getScore = (evaluation) =>
    Number(evaluation.averageScore) || 0;

  const getRatingCategory = (score) => {
    if (score >= 8) return "Excellent";
    if (score >= 6) return "Good";
    if (score >= 4) return "Average";
    return "Needs Improvement";
  };

  const yearEvaluations = useMemo(() => {
    return evaluations.filter((evaluation) => {
      if (!evaluation.evaluationDate) return false;

      const year = new Date(
        `${evaluation.evaluationDate}`.slice(0, 10) + "T00:00:00"
      ).getFullYear();

      return year === Number(selectedYear);
    });
  }, [evaluations, selectedYear]);

  const totalEvaluations = yearEvaluations.length;

  const averageScore = totalEvaluations
    ? yearEvaluations.reduce(
        (total, evaluation) => total + getScore(evaluation),
        0
      ) / totalEvaluations
    : 0;

  const ratingCounts = {
    Excellent: 0,
    Good: 0,
    Average: 0,
    "Needs Improvement": 0,
  };

  yearEvaluations.forEach((evaluation) => {
    const category = getRatingCategory(getScore(evaluation));
    ratingCounts[category]++;
  });

  const ratingData = [
    { name: "Excellent", value: ratingCounts.Excellent },
    { name: "Good", value: ratingCounts.Good },
    { name: "Average", value: ratingCounts.Average },
    {
      name: "Needs Improvement",
      value: ratingCounts["Needs Improvement"],
    },
  ];

  const departmentData = departments.map((department) => {
    const departmentEvaluations = yearEvaluations.filter(
      (evaluation) => {
        const employee = getEmployee(evaluation.employeeId);

        return (
          Number(employee?.departmentId) === Number(department.id)
        );
      }
    );

    const departmentAverage = departmentEvaluations.length
      ? departmentEvaluations.reduce(
          (total, evaluation) => total + getScore(evaluation),
          0
        ) / departmentEvaluations.length
      : 0;

    return {
      department: department.name,
      score: Number(departmentAverage.toFixed(2)),
      count: departmentEvaluations.length,
    };
  }).filter((department) => department.count > 0);

  const filteredEvaluations = [...yearEvaluations].sort(
    (a, b) =>
      new Date(b.evaluationDate) - new Date(a.evaluationDate)
  );

  // Pagination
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

  const exportReport = () => {
    const rows = [
      ["Performance Reports", selectedYear],
      [],
      ["Total Evaluations", totalEvaluations],
      ["Average Score", averageScore.toFixed(2) + " / 10"],
      [],
      ["Department Performance"],
      ["Department", "Average Score", "Evaluation Count"],
      ...departmentData.map((item) => [
        item.department,
        item.score,
        item.count,
      ]),
      [],
      ["Rating Distribution"],
      ["Rating", "Count"],
      ...ratingData.map((item) => [item.name, item.value]),
      [],
      [
        "Employee",
        "Department",
        "Reviewer",
        "Score",
        "Evaluation Date",
        "Evaluation Period",
      ],
      ...filteredEvaluations.map((evaluation) => [
        evaluation.employeeName || "-",
        getDepartmentName(evaluation.employeeId),
        evaluation.evaluatorName || "-",
        getScore(evaluation) + " / 10",
        formatDate(evaluation.evaluationDate),
        evaluation.evaluationPeriod || "-",
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `PeopleFlow-Performance-Reports-${selectedYear}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="performance-reports-main">
        <Topbar
          title="Performance Reports"
          subtitle="Analyze employee performance and evaluation results"
        />

        <div className="performance-reports-content">
          <Link to="/reports" className="report-back-button">
            ← Back to Reports
          </Link>

          <div className="performance-reports-heading">
            <div>
              <h1>Performance Reports</h1>
              <p>Performance insights and evaluation analytics</p>
            </div>

            <div className="performance-report-actions">
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  setCurrentPage(1);
                }}
              >
                {[currentYear, currentYear - 1, currentYear - 2].map(
                  (year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  )
                )}
              </select>

              <button
                className="report-export-btn"
                onClick={exportReport}
                disabled={loading}
              >
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>

          {error && (
            <p className="performance-report-error">{error}</p>
          )}

          <div className="performance-stats-grid">
            <div className="performance-stat-card">
              <div className="performance-stat-icon blue">
                <Star size={21} />
              </div>
              <div>
                <p>Total Evaluations</p>
                <h2>{loading ? "..." : totalEvaluations}</h2>
                <span>Across all departments</span>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <p>Recorded Evaluations</p>
                <h2>{loading ? "..." : totalEvaluations}</h2>
                <span>Saved evaluation records</span>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon purple">
                <TrendingUp size={21} />
              </div>
              <div>
                <p>Average Score</p>
                <h2>
                  {loading ? "..." : `${averageScore.toFixed(1)} / 10`}
                </h2>
                <span>Organization average</span>
              </div>
            </div>
          </div>

          <div className="performance-charts-grid">
            <section className="performance-chart-panel">
              <div className="performance-panel-heading">
                <div>
                  <h3>Average Score by Department</h3>
                  <p>Department performance comparison</p>
                </div>
                <span className="chart-period">{selectedYear}</span>
              </div>

              <div className="performance-chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="department"
                      tick={{ fontSize: 11 }}
                    />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Bar
                      dataKey="score"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                      barSize={32}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="performance-chart-panel">
              <div className="performance-panel-heading">
                <div>
                  <h3>Employee Rating Distribution</h3>
                  <p>Evaluation rating breakdown</p>
                </div>
              </div>

              <div className="performance-pie-container">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={ratingData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                    >
                      {ratingData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={ratingColors[index]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="performance-chart-legend">
                {ratingData.map((item, index) => {
                  const percentage = totalEvaluations
                    ? Math.round(
                        (item.value / totalEvaluations) * 100
                      )
                    : 0;

                  return (
                    <div key={item.name}>
                      <span
                        className="legend-dot"
                        style={{
                          backgroundColor: ratingColors[index],
                        }}
                      />
                      <span>{item.name}</span>
                      <strong>{percentage}%</strong>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <section className="performance-department-panel">
            <div className="performance-panel-heading">
              <div>
                <h3>Department Performance Overview</h3>
                <p>Average evaluation scores by department</p>
              </div>
            </div>

            <div className="department-score-list">
              {departmentData.map((item) => (
                <div
                  className="department-score-item"
                  key={item.department}
                >
                  <div className="department-score-info">
                    <span>{item.department}</span>
                    <strong>{item.score.toFixed(1)} / 10</strong>
                  </div>

                  <div className="department-score-track">
                    <div
                      className="department-score-fill"
                      style={{
                        width: `${Math.min(
                          (item.score / 10) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}

              {!loading && departmentData.length === 0 && (
                <p>No department evaluation data found.</p>
              )}
            </div>
          </section>

          <section className="performance-table-panel">
            <div className="performance-panel-heading">
              <div>
                <h3>Recent Evaluations</h3>
                <p>Latest employee performance reviews</p>
              </div>

              <div className="performance-table-actions">
                <Link
                  to="/performance"
                  className="performance-view-all"
                >
                  View All
                </Link>
              </div>
            </div>

            <div className="performance-table-wrapper">
              <table className="performance-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Reviewer</th>
                    <th>Score</th>
                    <th>Review Date</th>
                    <th>Period</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="performance-no-results"
                      >
                        Loading evaluations...
                      </td>
                    </tr>
                  ) : filteredEvaluations.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="performance-no-results"
                      >
                        No evaluations found for this year.
                      </td>
                    </tr>
                  ) : (
                    paginatedEvaluations.map((evaluation) => (
                      <tr key={evaluation.id}>
                        <td className="performance-employee-name">
                          {evaluation.employeeName || "-"}
                        </td>
                        <td>
                          {getDepartmentName(evaluation.employeeId)}
                        </td>
                        <td>{evaluation.evaluatorName || "-"}</td>
                        <td className="performance-score">
                          {getScore(evaluation).toFixed(1)} / 10
                        </td>
                        <td>{formatDate(evaluation.evaluationDate)}</td>
                        <td>
                          {evaluation.evaluationPeriod || "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {!loading && !error && (
              <div className="performance-report-pagination">
                <span>
                  Showing {startItem}-{endItem} of {filteredEvaluations.length} evaluations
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
                      className={currentPage === index + 1 ? "active" : ""}
                      onClick={() => goToPage(index + 1)}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages || totalPages === 0}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default PerformanceReports;
