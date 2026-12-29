import { useEffect, useState } from "react";
import {
  Users,
  BriefcaseBusiness,
  CalendarClock,
  Receipt,
  Clock,
  CheckCircle2,
  XCircle,
  GraduationCap,
  RefreshCw,
} from "lucide-react";

import api from "../../../api/axios";
import "./HRDashboard.css";

function HRDashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activePositions: 0,
    pendingLeaves: 0,
    pendingExpenses: 0,
  });

  const [leaveStats, setLeaveStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [leaveRequests, setLeaveRequests] = useState([]);
  const [trainings, setTrainings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");

    const requests = await Promise.allSettled([
      api.get("/employees/count"),
      api.get("/positions/count/active?active=true"),
      api.get("/leave-requests/count/status/PENDING"),
      api.get("/expense-claims/status?status=PENDING"),
      api.get("/leave-requests/pending"),
      api.get("/leave-requests/count/status/APPROVED"),
      api.get("/leave-requests/count/status/REJECTED"),
      api.get("/employees"),
      api.get("/trainings"),
    ]);

    const getData = (index, fallback = 0) =>
      requests[index].status === "fulfilled"
        ? requests[index].value.data
        : fallback;

    if (requests.some((request) => request.status === "rejected")) {
      setError("Some dashboard data could not be loaded.");
    }

    const pendingExpensesData = getData(3, []);

    setStats({
      totalEmployees: getData(0),
      activePositions: getData(1),
      pendingLeaves: getData(2),
      pendingExpenses: Array.isArray(pendingExpensesData)
        ? pendingExpensesData.length
        : 0,
    });

    setLeaveStats({
      pending: getData(2),
      approved: getData(5),
      rejected: getData(6),
    });

    const leaveData = getData(4, []);

    setLeaveRequests(
      Array.isArray(leaveData)
        ? [...leaveData].sort(
            (a, b) =>
              new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
          )
        : []
    );

    const trainingData = getData(8, []);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    setTrainings(
      Array.isArray(trainingData)
        ? trainingData
            .filter((training) => {
              if (!training.startDate) return false;

              const startDate = new Date(
                `${training.startDate}T00:00:00`
              );

              return startDate >= today;
            })
            .sort(
              (a, b) =>
                new Date(a.startDate) - new Date(b.startDate)
            )
            .slice(0, 5)
        : []
    );

    const employeeData = getData(7, []);

    setEmployeeStatus(
      Array.isArray(employeeData) ? employeeData : []
    );

    setLoading(false);
  };

  const [employeeStatus, setEmployeeStatus] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const activeEmployees = employeeStatus.filter(
    (employee) => employee.status === "ACTIVE"
  ).length;

  const otherEmployees = Math.max(
    0,
    stats.totalEmployees - activeEmployees
  );

  const employeeMax = Math.max(stats.totalEmployees, 1);

  const employeeChartData = [
    { label: "Active", value: activeEmployees },
    { label: "Other", value: otherEmployees },
  ];

  const statCards = [
    {
      title: "Total Employees",
      value: stats.totalEmployees,
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Positions",
      value: stats.activePositions,
      icon: BriefcaseBusiness,
      color: "green",
    },
    {
      title: "Pending Leaves",
      value: stats.pendingLeaves,
      icon: CalendarClock,
      color: "orange",
    },
    {
      title: "Pending Expenses",
      value: stats.pendingExpenses,
      icon: Receipt,
      color: "purple",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatLeaveType = (type) => {
    if (!type) return "-";

    return type
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const formatStatus = (status) => {
    if (!status) return "-";

    return status
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  return (
    <div className="hr-dashboard">
      <div className="hr-dashboard-header">
        <div>
          <h1>HR Dashboard</h1>
          <p>Welcome back! Here's your human resources overview.</p>
        </div>

        <div className="hr-dashboard-date">{currentDate}</div>
      </div>

      {error && <p className="dashboard-error">{error}</p>}

      <div className="hr-dashboard-stats">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="hr-stat-card" key={stat.title}>
              <div className="hr-stat-card-top">
                <div className={`hr-stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <p className="hr-stat-title">{stat.title}</p>

              <div className="hr-stat-bottom">
                <h2>{loading ? "..." : stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hr-dashboard-grid">
        <section className="hr-dashboard-card hr-employee-chart">
          <div className="hr-section-header">
            <div>
              <h3>Employee Overview</h3>
              <p>Current employee status distribution</p>
            </div>

            <button
              className="hr-period-label"
              type="button"
              onClick={fetchDashboardData}
              disabled={loading}
            >
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>

          <div className="hr-chart-summary">
            <h2>{loading ? "..." : stats.totalEmployees}</h2>
            <span>Total Employees</span>
          </div>

          <div className="hr-chart">
            <div className="hr-chart-grid-lines">
              <span>{employeeMax}</span>
              <span>{Math.round(employeeMax * 0.75)}</span>
              <span>{Math.round(employeeMax * 0.5)}</span>
              <span>{Math.round(employeeMax * 0.25)}</span>
              <span>0</span>
            </div>

            <div className="hr-chart-bars">
              {employeeChartData.map((item) => (
                <div className="hr-chart-column" key={item.label}>
                  <div className="hr-chart-bar-wrapper">
                    <div
                      className="hr-chart-bar"
                      style={{
                        height: `${(item.value / employeeMax) * 100}%`,
                      }}
                      title={`${item.label}: ${item.value}`}
                    />
                  </div>

                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="hr-dashboard-card hr-activity-card">
          <div className="hr-section-header">
            <div>
              <h3>Leave Overview</h3>
              <p>Current leave request statuses</p>
            </div>
          </div>

          <div className="hr-activity-list">
            <div className="hr-activity-item">
              <div className="hr-activity-icon leave">
                <Clock size={17} />
              </div>

              <div className="hr-activity-info">
                <p><strong>Pending Requests</strong></p>
                <span>Awaiting review</span>
              </div>

              <strong>{loading ? "..." : leaveStats.pending}</strong>
            </div>

            <div className="hr-activity-item">
              <div className="hr-activity-icon employee">
                <CheckCircle2 size={17} />
              </div>

              <div className="hr-activity-info">
                <p><strong>Approved Requests</strong></p>
                <span>Successfully approved</span>
              </div>

              <strong>{loading ? "..." : leaveStats.approved}</strong>
            </div>

            <div className="hr-activity-item">
              <div className="hr-activity-icon expense">
                <XCircle size={17} />
              </div>

              <div className="hr-activity-info">
                <p><strong>Rejected Requests</strong></p>
                <span>Rejected applications</span>
              </div>

              <strong>{loading ? "..." : leaveStats.rejected}</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="hr-dashboard-card hr-leave-card">
        <div className="hr-section-header">
          <div>
            <h3>Recent Leave Requests</h3>
            <p>Latest employee leave applications</p>
          </div>

          <button
            className="hr-period-label"
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>

        <div className="hr-table-wrapper">
          <table className="hr-dashboard-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee Number</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Request Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {leaveRequests.length > 0 ? (
                leaveRequests.slice(0, 5).map((request) => (
                  <tr key={request.id}>
                    <td className="hr-employee-name">
                      {request.employeeName || "-"}
                    </td>

                    <td>{request.employeeNumber || "-"}</td>
                    <td>{formatLeaveType(request.leaveType)}</td>
                    <td>{formatDate(request.startDate)}</td>
                    <td>{formatDate(request.endDate)}</td>
                    <td>{formatDateTime(request.createdAt)}</td>

                    <td>
                      <span
                        className={`hr-leave-status ${request.status?.toLowerCase()}`}
                      >
                        {formatStatus(request.status)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    {loading
                      ? "Loading leave requests..."
                      : "No pending leave requests found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="hr-dashboard-card hr-training-card">
        <div className="hr-section-header">
          <div>
            <h3>Upcoming Trainings</h3>
            <p>Scheduled employee training programs</p>
          </div>
        </div>

        <div className="hr-training-list">
          {trainings.length > 0 ? (
            trainings.map((training) => (
              <div className="hr-training-item" key={training.id}>
                <div className="hr-training-icon">
                  <GraduationCap size={21} />
                </div>

                <div className="hr-training-info">
                  <h4>{training.title}</h4>
                  <p>
                    {training.provider || training.instructor || "No provider"}
                    {" · "}
                    {formatDate(training.startDate)}
                    {training.endDate &&
                      ` - ${formatDate(training.endDate)}`}
                  </p>
                </div>

                <span className="hr-training-participants">
                  {formatStatus(training.status)}
                </span>
              </div>
            ))
          ) : (
            <p>
              {loading
                ? "Loading trainings..."
                : "No upcoming trainings found."}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default HRDashboard;
