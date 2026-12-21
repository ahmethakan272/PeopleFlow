import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { Link } from "react-router-dom";
import {
  Users,
  DollarSign,
  CalendarDays,
  Star,
  Download,
} from "lucide-react";

import "./Reports.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const getArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

const getDateYear = (date) => {
  if (!date) return null;
  const parsed = new Date(`${date}`.slice(0, 10));
  return Number.isNaN(parsed.getTime()) ? null : parsed.getFullYear();
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const getLeaveTypeName = (type) => {
  const names = {
    ANNUAL: "Annual Leave",
    SICK: "Sick Leave",
    MATERNITY: "Maternity Leave",
    PATERNITY: "Paternity Leave",
    UNPAID: "Unpaid Leave",
    MARRIAGE: "Marriage Leave",
    BEREAVEMENT: "Bereavement Leave",
    OTHER: "Other",
  };

  return names[type] || type || "Other";
};

function Reports() {
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        api.get("/employees"),
        api.get("/departments"),
        api.get("/payrolls"),
        api.get("/leave-requests"),
        api.get("/performance-evaluations"),
      ]);

      const setters = [
        setEmployees,
        setDepartments,
        setPayrolls,
        setLeaveRequests,
        setEvaluations,
      ];

      let failedCount = 0;

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          setters[index](getArray(result.value.data));
        } else {
          failedCount++;
        }
      });

      if (failedCount === results.length) {
        setError("Reports could not be loaded. Please check your connection and permissions.");
      } else if (failedCount > 0) {
        setError("Some report data could not be loaded. Check your account permissions.");
      }

      setLoading(false);
    };

    fetchReports();
  }, []);

  const year = Number(selectedYear);

  const yearlyPayrolls = payrolls.filter(
    (payroll) => Number(payroll.payrollYear) === year
  );

  const yearlyLeaves = leaveRequests.filter(
    (leave) => getDateYear(leave.startDate) === year
  );

  const yearlyEvaluations = evaluations.filter(
    (evaluation) => getDateYear(evaluation.evaluationDate) === year
  );

  const totalPayroll = yearlyPayrolls.reduce(
    (total, payroll) => total + (Number(payroll.netSalary) || 0),
    0
  );

  const approvedLeaves = yearlyLeaves.filter(
    (leave) => leave.status === "APPROVED"
  ).length;

  const pendingLeaves = yearlyLeaves.filter(
    (leave) => leave.status === "PENDING"
  ).length;

  const rejectedLeaves = yearlyLeaves.filter(
    (leave) => leave.status === "REJECTED"
  ).length;

  const averagePerformance = yearlyEvaluations.length
    ? yearlyEvaluations.reduce(
        (total, evaluation) =>
          total + (Number(evaluation.averageScore) || 0),
        0
      ) / yearlyEvaluations.length
    : 0;

  const departmentData = departments.map((department) => ({
    department: department.name,
    employees: employees.filter(
      (employee) =>
        Number(employee.departmentId) === Number(department.id)
    ).length,
  }));

  const payrollData = monthNames.map((month, index) => ({
    month,
    amount: yearlyPayrolls
      .filter((payroll) => Number(payroll.payrollMonth) === index + 1)
      .reduce(
        (total, payroll) => total + (Number(payroll.netSalary) || 0),
        0
      ),
  }));

  const leaveData = [
    { name: "Approved", value: approvedLeaves },
    { name: "Pending", value: pendingLeaves },
    { name: "Rejected", value: rejectedLeaves },
  ];

  const excellentCount = yearlyEvaluations.filter(
    (evaluation) => Number(evaluation.averageScore) >= 8
  ).length;

  const goodCount = yearlyEvaluations.filter(
    (evaluation) =>
      Number(evaluation.averageScore) >= 6 &&
      Number(evaluation.averageScore) < 8
  ).length;

  const improvementCount = yearlyEvaluations.filter(
    (evaluation) => Number(evaluation.averageScore) < 6
  ).length;

  const getPercentage = (count) =>
    yearlyEvaluations.length
      ? Math.round((count / yearlyEvaluations.length) * 100)
      : 0;

  const performanceData = [
    {
      label: "Excellent Performance",
      percentage: getPercentage(excellentCount),
      className: "excellent",
    },
    {
      label: "Good Performance",
      percentage: getPercentage(goodCount),
      className: "good",
    },
    {
      label: "Needs Improvement",
      percentage: getPercentage(improvementCount),
      className: "improvement",
    },
  ];

  const exportReport = () => {
    const rows = [
      ["PeopleFlow Reports", selectedYear],
      [],
      ["Metric", "Value"],
      ["Total Employees", employees.length],
      ["Departments", departments.length],
      ["Total Payroll", totalPayroll],
      ["Leave Requests", yearlyLeaves.length],
      ["Approved Leaves", approvedLeaves],
      ["Pending Leaves", pendingLeaves],
      ["Rejected Leaves", rejectedLeaves],
      ["Performance Evaluations", yearlyEvaluations.length],
      ["Average Performance", averagePerformance.toFixed(2)],
      [],
      ["Employees by Department"],
      ["Department", "Employees"],
      ...departmentData.map((item) => [item.department, item.employees]),
      [],
      ["Monthly Payroll"],
      ["Month", "Net Payroll"],
      ...payrollData.map((item) => [item.month, item.amount]),
      [],
      ["Leave Overview"],
      ["Status", "Requests"],
      ...leaveData.map((item) => [item.name, item.value]),
      [],
      ["Performance Summary"],
      ["Category", "Percentage"],
      ...performanceData.map((item) => [item.label, `${item.percentage}%`]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `PeopleFlow-Report-${selectedYear}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="reports-main">
        <Topbar
          title="Reports Dashboard"
          subtitle="Analyze and monitor your organization"
        />

        <div className="reports-content">
          <div className="reports-heading">
            <div>
              <h1>Reports & Analytics</h1>
              <p>
                Get insights into your workforce and business performance.
              </p>
            </div>

            <div className="report-actions">
              <select
                value={selectedYear}
                onChange={(event) => setSelectedYear(event.target.value)}
              >
                {[0, 1, 2, 3, 4].map((offset) => (
                  <option key={offset} value={String(currentYear - offset)}>
                    {currentYear - offset}
                  </option>
                ))}
              </select>

              <button
                className="export-button"
                onClick={exportReport}
                disabled={loading}
              >
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>

          {error && <p className="reports-error">{error}</p>}

          <section className="report-stats">
            <div className="report-stat-card">
              <div className="report-stat-icon blue">
                <Users size={21} />
              </div>
              <span>Total Employees</span>
              <h2>{loading ? "..." : employees.length}</h2>
              <small>Current workforce</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon green">
                <DollarSign size={21} />
              </div>
              <span>Total Payroll</span>
              <h2>{loading ? "..." : formatCurrency(totalPayroll)}</h2>
              <small>{selectedYear} net payroll</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon orange">
                <CalendarDays size={21} />
              </div>
              <span>Leave Requests</span>
              <h2>{loading ? "..." : yearlyLeaves.length}</h2>
              <small>{selectedYear} requests</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon purple">
                <Star size={21} />
              </div>
              <span>Average Performance</span>
              <h2>
                {loading
                  ? "..."
                  : `${averagePerformance.toFixed(1)}/10`}
              </h2>
              <small>{yearlyEvaluations.length} evaluations</small>
            </div>
          </section>

          <section className="reports-chart-grid">
            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Employees by Department</h3>
                  <p>Workforce distribution across departments</p>
                </div>
              </div>

              <div className="report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar
                      dataKey="employees"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Monthly Payroll Trend</h3>
                  <p>Monthly net payroll expenses (USD)</p>
                </div>
              </div>

              <div className="report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={payrollData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => formatCurrency(value)}
                    />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Leave Request Overview</h3>
                  <p>Distribution of leave request statuses</p>
                </div>
              </div>

              <div className="report-chart pie-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={leaveData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={95}
                      label
                    >
                      {leaveData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Performance Summary</h3>
                  <p>
                    Evaluation distribution for {selectedYear}
                  </p>
                </div>
              </div>

              <div className="performance-summary">
                {performanceData.map((item) => (
                  <div className="performance-item" key={item.label}>
                    <div>
                      <span>{item.label}</span>
                      <strong>{loading ? "..." : `${item.percentage}%`}</strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className={`progress-fill ${item.className}`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="performance-note">
                Based on evaluation scores: Excellent (8–10), Good (6–7.9),
                Needs Improvement (below 6).
              </div>
            </div>
          </section>

          <section className="report-page-links">
            <div className="panel-heading">
              <div>
                <h3>Detailed Reports</h3>
                <p>View detailed reports for each HR module.</p>
              </div>
            </div>

            <div className="report-page-links-grid">
              <Link to="/reports/employees" className="report-page-link">
                Employee Reports →
              </Link>

              <Link to="/reports/leaves" className="report-page-link">
                Leave Reports →
              </Link>

              <Link to="/reports/payrolls" className="report-page-link">
                Payroll Reports →
              </Link>

              <Link to="/reports/performance" className="report-page-link">
                Performance Reports →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Reports;
