import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  CalendarClock,
  Building2,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
} from "lucide-react";

import api from "../../../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    pendingLeaves: 0,
    departments: 0,
  });

  const [leaveStats, setLeaveStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [leaveRequests, setLeaveRequests] = useState([]);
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
      api.get("/employees/status/ACTIVE"),
      api.get("/leave-requests/count/status/PENDING"),
      api.get("/departments/count"),
      api.get("/leave-requests/pending"),
      api.get("/leave-requests/count/status/APPROVED"),
      api.get("/leave-requests/count/status/REJECTED"),
    ]);

    const getData = (index, fallback = 0) =>
      requests[index].status === "fulfilled"
        ? requests[index].value.data
        : fallback;

    if (requests.some((request) => request.status === "rejected")) {
      setError("Some dashboard data could not be loaded.");
    }

    const totalEmployees = getData(0);
    const activeData = getData(1, []);
    const activeEmployees = Array.isArray(activeData)
      ? activeData.length
      : 0;

    const pendingLeaves = getData(2);
    const departments = getData(3);

    setStats({
      totalEmployees,
      activeEmployees,
      pendingLeaves,
      departments,
    });

    setLeaveStats({
      pending: pendingLeaves,
      approved: getData(5),
      rejected: getData(6),
    });

    setLeaveRequests(getData(4, []));
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const otherEmployees = Math.max(
    0,
    stats.totalEmployees - stats.activeEmployees
  );

  const employeeChartData = [
    { label: "Active", value: stats.activeEmployees },
    { label: "Other", value: otherEmployees },
  ];

  const employeeMax = Math.max(stats.totalEmployees, 1);

  const statCards = [
    {
      title: "Total Employees",
      value: stats.totalEmployees,
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Employees",
      value: stats.activeEmployees,
      icon: UserCheck,
      color: "green",
    },
    {
      title: "Pending Leaves",
      value: stats.pendingLeaves,
      icon: CalendarClock,
      color: "orange",
    },
    {
      title: "Departments",
      value: stats.departments,
      icon: Building2,
      color: "purple",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-US");
  };

  const formatLeaveType = (type) => {
    if (!type) return "-";

    return type
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening in your organization.</p>
        </div>

        <div className="dashboard-date">
          {currentDate}
        </div>
      </div>

      {error && <p className="dashboard-error">{error}</p>}

      {/* Statistics */}
      <div className="dashboard-stats">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-card-top">
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>

                <button className="stat-more" type="button">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <p className="stat-title">{stat.title}</p>

              <div className="stat-bottom">
                <h2>{loading ? "..." : stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Employee Chart */}
        <section className="dashboard-card employee-chart">
          <div className="section-header">
            <div>
              <h3>Employee Overview</h3>
              <p>Current employee status distribution</p>
            </div>

            <button
              className="period-button"
              type="button"
              onClick={fetchDashboardData}
              disabled={loading}
            >
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>

          <div className="chart-summary">
            <h2>{loading ? "..." : stats.totalEmployees}</h2>
            <span>Total Employees</span>
          </div>

          <div className="chart">
            <div className="chart-grid-lines">
              <span>{employeeMax}</span>
              <span>{Math.round(employeeMax * 0.75)}</span>
              <span>{Math.round(employeeMax * 0.5)}</span>
              <span>{Math.round(employeeMax * 0.25)}</span>
              <span>0</span>
            </div>

            <div className="chart-bars">
              {employeeChartData.map((item) => (
                <div className="chart-column" key={item.label}>
                  <div className="chart-bar-wrapper">
                    <div
                      className="chart-bar"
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

        {/* Recent Activities */}
        <section className="dashboard-card activity-card">
          <div className="section-header">
            <div>
              <h3>Leave Overview</h3>
              <p>Current leave request statuses</p>
            </div>

            <button
              className="text-button"
              type="button"
              onClick={fetchDashboardData}
              disabled={loading}
            >
              Refresh
            </button>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon leave">
                <Clock size={17} />
              </div>

              <div className="activity-info">
                <p><strong>Pending Requests</strong></p>
                <span>Awaiting review</span>
              </div>

              <strong>{leaveStats.pending}</strong>
            </div>

            <div className="activity-item">
              <div className="activity-icon employee">
                <CheckCircle2 size={17} />
              </div>

              <div className="activity-info">
                <p><strong>Approved Requests</strong></p>
                <span>Successfully approved</span>
              </div>

              <strong>{leaveStats.approved}</strong>
            </div>

            <div className="activity-item">
              <div className="activity-icon performance">
                <XCircle size={17} />
              </div>

              <div className="activity-info">
                <p><strong>Rejected Requests</strong></p>
                <span>Rejected applications</span>
              </div>

              <strong>{leaveStats.rejected}</strong>
            </div>
          </div>
        </section>
      </div>

      {/* Leave Requests */}
      <section className="dashboard-card leave-card">
        <div className="section-header">
          <div>
            <h3>Recent Leave Requests</h3>
            <p>Overview of pending employee leave applications</p>
          </div>

          <button
            className="text-button"
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
          >
            View latest
          </button>
        </div>

        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee Number</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {leaveRequests.length > 0 ? (
                leaveRequests.map((request) => (
                  <tr key={request.id}>
                    <td className="employee-name">
                      {request.employeeName}
                    </td>

                    <td>{request.employeeNumber}</td>
                    <td>{formatLeaveType(request.leaveType)}</td>
                    <td>{formatDate(request.startDate)}</td>
                    <td>{formatDate(request.endDate)}</td>

                    <td>
                      <span
                        className={`leave-status ${request.status?.toLowerCase()}`}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td>
                      <button className="table-action" type="button">
                        <MoreHorizontal size={19} />
                      </button>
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
    </div>
  );
}

export default Dashboard;