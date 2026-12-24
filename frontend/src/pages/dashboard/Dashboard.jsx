
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import {
  Sparkles,
  Users,
  Building2,
  CalendarClock,
  Star,
} from "lucide-react";

import "./Dashboard.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const leaveColors = ["#2563EB", "#10B981", "#F59E0B", "#94A3B8"];

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const getArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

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

const getStatusName = (status) => {
  if (!status) return "Unknown";

  return status.charAt(0) + status.slice(1).toLowerCase();
};

const getDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return "-";

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "-";
  }

  const days = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;

  return `${Math.max(days, 0)} Days`;
};

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  const greetingRole = roles.includes("HR") ? "HR" : "Admin";

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        api.get("/employees"),
        api.get("/departments"),
        api.get("/leave-requests"),
        api.get("/performance-evaluations"),
      ]);

      const [employeeResult, departmentResult, leaveResult, evaluationResult] =
        results;

      let failedRequests = 0;

      if (employeeResult.status === "fulfilled") {
        setEmployees(getArray(employeeResult.value.data));
      } else {
        failedRequests++;
      }

      if (departmentResult.status === "fulfilled") {
        setDepartments(getArray(departmentResult.value.data));
      } else {
        failedRequests++;
      }

      if (leaveResult.status === "fulfilled") {
        setLeaveRequests(getArray(leaveResult.value.data));
      } else {
        failedRequests++;
      }

      if (evaluationResult.status === "fulfilled") {
        setEvaluations(getArray(evaluationResult.value.data));
      } else {
        failedRequests++;
      }

      if (failedRequests === 4) {
        setError("Dashboard data could not be loaded. Please check your connection and permissions.");
      } else if (failedRequests > 0) {
        setError("Some dashboard data could not be loaded. Check your account permissions.");
      }

      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const pendingLeaves = leaveRequests.filter(
    (request) => request.status === "PENDING"
  ).length;

  const newEmployeesThisMonth = employees.filter((employee) => {
    if (!employee.hireDate) return false;

    const hireDate = new Date(`${employee.hireDate}T00:00:00`);

    return (
      hireDate.getFullYear() === currentYear &&
      hireDate.getMonth() === currentMonth
    );
  }).length;

  const approvedLeaves = leaveRequests.filter(
    (request) => request.status === "APPROVED"
  ).length;

  const employeeData = departments.map((department) => ({
    department: department.name,
    employees: employees.filter(
      (employee) =>
        Number(employee.departmentId) === Number(department.id)
    ).length,
  }));

  const hiringData = monthNames.map((month, index) => ({
    month,
    employees: employees.filter((employee) => {
      if (!employee.hireDate) return false;

      const hireDate = new Date(`${employee.hireDate}T00:00:00`);

      return (
        hireDate.getFullYear() === currentYear &&
        hireDate.getMonth() === index
      );
    }).length,
  }));

  const leaveTypeCounts = leaveRequests.reduce((counts, request) => {
    const type = request.leaveType || "OTHER";
    counts[type] = (counts[type] || 0) + 1;
    return counts;
  }, {});

  const leaveData = Object.entries(leaveTypeCounts).map(([type, value]) => ({
    name: getLeaveTypeName(type),
    value,
  }));

  const recentLeaves = [...leaveRequests]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || a.startDate || 0);
      const dateB = new Date(b.createdAt || b.startDate || 0);
      return dateB - dateA;
    })
    .slice(0, 5);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Dashboard"
          subtitle="Welcome back! Here's what's happening today."
        />

        <section className="dashboard-content">
          <div className="welcome-banner">
            <div>
              <h2>Good Morning, {greetingRole}!</h2>
              <p>
                Here's an overview of your organization's
                workforce and activities.
              </p>
            </div>

            <div className="welcome-icon">
              <Sparkles size={24} />
            </div>
          </div>

          {error && (
            <p className="dashboard-error">
              {error}
            </p>
          )}

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon employees-icon">
                <Users size={22} />
              </div>
              <p>Total Employees</p>
              <h2>{loading ? "..." : employees.length}</h2>
              <span className="stat-description">Active workforce</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon departments-icon">
                <Building2 size={22} />
              </div>
              <p>Departments</p>
              <h2>{loading ? "..." : departments.length}</h2>
              <span className="stat-description">Organization units</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon leave-icon">
                <CalendarClock size={22} />
              </div>
              <p>Pending Leaves</p>
              <h2>{loading ? "..." : pendingLeaves}</h2>
              <span className="stat-description">Awaiting approval</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon performance-icon">
                <Star size={22} />
              </div>
              <p>Evaluations</p>
              <h2>{loading ? "..." : evaluations.length}</h2>
              <span className="stat-description">Recorded evaluations</span>
            </div>
          </div>

          <div className="charts-grid">
            <div className="dashboard-panel chart-panel">
              <div className="panel-header">
                <h3>Employees by Department</h3>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={employeeData}>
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

            <div className="dashboard-panel chart-panel">
              <div className="panel-header">
                <h3>Monthly Hiring ({currentYear})</h3>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={hiringData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="employees"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="dashboard-bottom-grid">
            <div className="dashboard-panel chart-panel leave-chart-panel">
              <div className="panel-header">
                <h3>Leave Overview</h3>
              </div>

              <div className="chart-container pie-chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={leaveData}
                      cx="50%"
                      cy="45%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {leaveData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={leaveColors[index % leaveColors.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="dashboard-panel">
              <div className="panel-header">
                <h3>Recent Leave Requests</h3>
                <Link to="/leaves">View All</Link>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Leave Type</th>
                      <th>Duration</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentLeaves.length > 0 ? (
                      recentLeaves.map((request) => (
                        <tr key={request.id}>
                          <td>{request.employeeName || "-"}</td>
                          <td>{getLeaveTypeName(request.leaveType)}</td>
                          <td>
                            {getDuration(request.startDate, request.endDate)}
                          </td>
                          <td>
                            <span
                              className={`status ${(request.status || "").toLowerCase()}`}
                            >
                              {getStatusName(request.status)}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4">
                          {loading ? "Loading..." : "No leave requests found."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="dashboard-panel activity-panel">
            <div className="panel-header">
              <h3>Quick Overview</h3>
            </div>

            <div className="overview-item">
              <div className="overview-dot blue-dot"></div>
              <div>
                <h4>New Employees This Month</h4>
                <p>{loading ? "..." : `${newEmployeesThisMonth} employees`}</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-dot green-dot"></div>
              <div>
                <h4>Approved Leaves</h4>
                <p>{loading ? "..." : `${approvedLeaves} requests approved`}</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-dot orange-dot"></div>
              <div>
                <h4>Recorded Evaluations</h4>
                <p>{loading ? "..." : `${evaluations.length} evaluations`}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
