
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
  Clock3,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

const departmentData = [
  { department: "Engineering", score: 4.5 },
  { department: "HR", score: 4.2 },
  { department: "Marketing", score: 4.1 },
  { department: "Finance", score: 4.4 },
  { department: "Sales", score: 3.9 },
  { department: "Operations", score: 4.3 },
];

const ratingData = [
  { name: "Excellent", value: 35 },
  { name: "Good", value: 40 },
  { name: "Average", value: 18 },
  { name: "Needs Improvement", value: 7 },
];

const ratingColors = ["#10B981", "#2563EB", "#F59E0B", "#EF4444"];

const evaluations = [
  {
    employee: "John Anderson",
    department: "Engineering",
    reviewer: "Sarah Miller",
    score: "4.8 / 5",
    date: "Dec 12, 2026",
    status: "Completed",
  },
  {
    employee: "Emily Davis",
    department: "Human Resources",
    reviewer: "Michael Brown",
    score: "4.5 / 5",
    date: "Dec 10, 2026",
    status: "Completed",
  },
  {
    employee: "Michael Wilson",
    department: "Sales",
    reviewer: "Sarah Miller",
    score: "3.9 / 5",
    date: "Dec 08, 2026",
    status: "Completed",
  },
  {
    employee: "Sophia Martinez",
    department: "Marketing",
    reviewer: "David Clark",
    score: "-",
    date: "Dec 15, 2026",
    status: "In Progress",
  },
  {
    employee: "James Taylor",
    department: "Finance",
    reviewer: "Michael Brown",
    score: "-",
    date: "Dec 18, 2026",
    status: "Pending",
  },
];

function PerformanceReports() {
  const [evaluationPeriod, setEvaluationPeriod] = useState("all");

  const filteredEvaluations = evaluations.filter((evaluation) => {
    if (evaluationPeriod === "all") return true;

    const month = new Date(evaluation.date).getMonth();
    const quarter = `Q${Math.floor(month / 3) + 1}`;

    return quarter === evaluationPeriod;
  });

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

            <button
              className="report-export-btn"
              onClick={() => window.print()}
            >
              <Download size={16} />
              Export Report
            </button>
          </div>

          <div className="performance-stats-grid">
            <div className="performance-stat-card">
              <div className="performance-stat-icon blue">
                <Star size={21} />
              </div>
              <div>
                <p>Total Evaluations</p>
                <h2>186</h2>
                <span>Across all departments</span>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <p>Completed Reviews</p>
                <h2>142</h2>
                <span>76.3% completion rate</span>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <p>Pending Reviews</p>
                <h2>44</h2>
                <span>Awaiting evaluation</span>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon purple">
                <TrendingUp size={21} />
              </div>
              <div>
                <p>Average Score</p>
                <h2>4.3 / 5</h2>
                <span>Strong overall performance</span>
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
                <span className="chart-period">2026</span>
              </div>

              <div className="performance-chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 5]} />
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
                {ratingData.map((item, index) => (
                  <div key={item.name}>
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: ratingColors[index] }}
                    />
                    <span>{item.name}</span>
                    <strong>{item.value}%</strong>
                  </div>
                ))}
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
                    <strong>{item.score.toFixed(1)} / 5</strong>
                  </div>

                  <div className="department-score-track">
                    <div
                      className="department-score-fill"
                      style={{
                        width: `${(item.score / 5) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="performance-table-panel">
            <div className="performance-panel-heading">
              <div>
                <h3>Recent Evaluations</h3>
                <p>Latest employee performance reviews</p>
              </div>

              <div className="performance-table-actions">
                <select
                  value={evaluationPeriod}
                  onChange={(e) => setEvaluationPeriod(e.target.value)}
                  className="performance-period-filter"
                >
                  <option value="all">All Periods</option>
                  <option value="Q1">Q1</option>
                  <option value="Q2">Q2</option>
                  <option value="Q3">Q3</option>
                  <option value="Q4">Q4</option>
                </select>

                <Link to="/performance" className="performance-view-all">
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
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEvaluations.map((evaluation) => (
                    <tr key={evaluation.employee}>
                      <td className="performance-employee-name">
                        {evaluation.employee}
                      </td>
                      <td>{evaluation.department}</td>
                      <td>{evaluation.reviewer}</td>
                      <td className="performance-score">
                        {evaluation.score}
                      </td>
                      <td>{evaluation.date}</td>
                      <td>
                        <span
                          className={`evaluation-status ${evaluation.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {evaluation.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredEvaluations.length === 0 && (
                    <tr>
                      <td colSpan="6" className="performance-no-results">
                        No evaluations found for this period.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default PerformanceReports;
