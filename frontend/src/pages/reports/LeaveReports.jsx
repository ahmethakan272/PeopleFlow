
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
  Legend,
  LineChart,
  Line,
} from "recharts";

import "./LeaveReports.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import api from "../../api/axios";

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

const leaveTypeLabels = {
  ANNUAL: "Annual",
  SICK: "Sick",
  MATERNITY: "Maternity",
  PATERNITY: "Paternity",
  UNPAID: "Unpaid",
  MARRIAGE: "Marriage",
  BEREAVEMENT: "Bereavement",
  OTHER: "Other",
};

const statusLabels = {
  APPROVED: "Approved",
  PENDING: "Pending",
  REJECTED: "Rejected",
};

const getDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  const difference = Math.round(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  return difference >= 0 ? difference + 1 : 0;
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

function LeaveReports() {
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const requestsPerPage = 10;

  const [leaveRequests, setLeaveRequests] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        setLoading(true);
        setError("");

        const [leaveResponse, employeeResponse, departmentResponse] =
          await Promise.all([
            api.get("/leave-requests"),
            api.get("/employees"),
            api.get("/departments"),
          ]);

        setLeaveRequests(
          Array.isArray(leaveResponse.data) ? leaveResponse.data : []
        );

        setEmployees(
          Array.isArray(employeeResponse.data) ? employeeResponse.data : []
        );

        setDepartments(
          Array.isArray(departmentResponse.data)
            ? departmentResponse.data
            : []
        );
      } catch (err) {
        console.error("Leave report data error:", err);
        setError("Failed to load leave report data.");
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, []);

  const employeeMap = useMemo(() => {
    return new Map(employees.map((employee) => [employee.id, employee]));
  }, [employees]);

  const departmentMap = useMemo(() => {
    return new Map(
      departments.map((department) => [department.id, department.name])
    );
  }, [departments]);

  const yearRequests = useMemo(() => {
    return leaveRequests.filter((request) => {
      const requestYear = new Date(request.startDate).getFullYear();
      return requestYear === Number(selectedYear);
    });
  }, [leaveRequests, selectedYear]);

  const filteredRequests = useMemo(() => {
    if (selectedStatus === "all") return yearRequests;

    return yearRequests.filter(
      (request) => request.status === selectedStatus.toUpperCase()
    );
  }, [yearRequests, selectedStatus]);

  const approvedRequests = yearRequests.filter(
    (request) => request.status === "APPROVED"
  );

  const pendingRequests = yearRequests.filter(
    (request) => request.status === "PENDING"
  );

  const rejectedRequests = yearRequests.filter(
    (request) => request.status === "REJECTED"
  );

  const totalRequests = yearRequests.length;
  const approvedCount = approvedRequests.length;
  const pendingCount = pendingRequests.length;

  const approvalRate =
    totalRequests > 0
      ? ((approvedCount / totalRequests) * 100).toFixed(1)
      : "0.0";

  const totalApprovedDays = approvedRequests.reduce(
    (total, request) =>
      total + getDuration(request.startDate, request.endDate),
    0
  );

  const averageDuration =
    approvedCount > 0
      ? (totalApprovedDays / approvedCount).toFixed(1)
      : "0.0";

  const leaveTypeData = Object.entries(leaveTypeLabels).map(
    ([type, label]) => ({
      type: label,
      requests: yearRequests.filter((request) => request.leaveType === type)
        .length,
    })
  );

  const leaveStatusData = [
    { name: "Approved", value: approvedCount },
    { name: "Pending", value: pendingCount },
    { name: "Rejected", value: rejectedRequests.length },
  ];

  const monthlyData = Array.from({ length: 12 }, (_, index) => {
    const month = new Date(Number(selectedYear), index, 1).toLocaleDateString(
      "en-US",
      { month: "short" }
    );

    return {
      month,
      requests: yearRequests.filter(
        (request) =>
          new Date(request.startDate).getMonth() === index
      ).length,
    };
  });

  const recentRequests = [...filteredRequests].sort((a, b) => {
    return (
      new Date(b.createdAt || b.startDate) -
      new Date(a.createdAt || a.startDate)
    );
  });

  const totalPages = Math.ceil(recentRequests.length / requestsPerPage);
  const startIndex = (currentPage - 1) * requestsPerPage;
  const paginatedRequests = recentRequests.slice(
    startIndex,
    startIndex + requestsPerPage
  );
  const startItem = recentRequests.length === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(
    startIndex + requestsPerPage,
    recentRequests.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getEmployeeName = (request) => {
    if (request.employeeName) return request.employeeName;

    const employee = employeeMap.get(request.employeeId);

    return employee
      ? `${employee.firstName} ${employee.lastName}`
      : "-";
  };

  const getDepartmentName = (request) => {
    const employee = employeeMap.get(request.employeeId);

    if (!employee) return "-";

    return (
      employee.departmentName ||
      departmentMap.get(employee.departmentId) ||
      "-"
    );
  };

  const exportReport = () => {
    const headers = [
      "Request ID",
      "Employee",
      "Department",
      "Leave Type",
      "Duration",
      "Start Date",
      "End Date",
      "Status",
    ];

    const rows = filteredRequests.map((request) => [
      request.id,
      getEmployeeName(request),
      getDepartmentName(request),
      leaveTypeLabels[request.leaveType] || request.leaveType,
      `${getDuration(request.startDate, request.endDate)} Days`,
      request.startDate,
      request.endDate,
      statusLabels[request.status] || request.status,
    ]);

    const csvContent = [headers, ...rows]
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
    link.download = `leave-report-${selectedYear}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="leave-reports-main">
        <Topbar
          title="Leave Reports"
          subtitle="Leave statistics and absence analytics"
        />

        <div className="leave-reports-content">
          <Link to="/reports" className="report-back-button">
            ← Back to Reports
          </Link>

          <div className="leave-report-heading">
            <div>
              <h1>Leave Reports</h1>
              <p>
                Monitor leave requests, employee absences and leave trends.
              </p>
            </div>

            <div className="leave-report-actions">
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
                className="leave-report-export-button"
                onClick={exportReport}
                disabled={loading}
              >
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>

          {error && <p className="leave-report-error">{error}</p>}

          <section className="leave-report-stats">
            <div className="leave-report-stat">
              <span>Total Requests</span>
              <h2>{loading ? "..." : totalRequests}</h2>
              <small>Current year</small>
            </div>

            <div className="leave-report-stat">
              <span>Approved Requests</span>
              <h2>{loading ? "..." : approvedCount}</h2>
              <small className="leave-green">
                {approvalRate}% approval rate
              </small>
            </div>

            <div className="leave-report-stat">
              <span>Pending Requests</span>
              <h2>{loading ? "..." : pendingCount}</h2>
              <small className="leave-orange">Awaiting review</small>
            </div>

            <div className="leave-report-stat">
              <span>Average Leave Duration</span>
              <h2>{loading ? "..." : `${averageDuration} Days`}</h2>
              <small>Per approved request</small>
            </div>
          </section>

          <section className="leave-report-charts">
            <div className="leave-report-panel">
              <div className="leave-panel-heading">
                <h3>Leave Requests by Type</h3>
                <p>Distribution of employee leave categories</p>
              </div>

              <div className="leave-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={leaveTypeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="type" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar
                      dataKey="requests"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="leave-report-panel">
              <div className="leave-panel-heading">
                <h3>Request Status Overview</h3>
                <p>Approval status distribution</p>
              </div>

              <div className="leave-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={leaveStatusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {leaveStatusData.map((entry, index) => (
                        <Cell key={entry.name} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="leave-report-panel leave-monthly-panel">
              <div className="leave-panel-heading">
                <h3>Monthly Leave Request Trend</h3>
                <p>Number of submitted requests per month</p>
              </div>

              <div className="leave-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="requests"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="leave-report-panel leave-table-panel">
            <div className="leave-panel-heading">
              <div>
                <h3>Recent Leave Requests</h3>
                <p>Overview of recent employee leave applications</p>
              </div>

              <div className="leave-table-actions">
                <select
                  value={selectedStatus}
                  onChange={(e) => {
                    setSelectedStatus(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">All Statuses</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>

                <Link to="/leaves" className="leave-view-all-button">
                  View All
                </Link>
              </div>
            </div>

            <div className="leave-report-table-wrapper">
              <table className="leave-report-table">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Leave Type</th>
                    <th>Duration</th>
                    <th>Start Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7">Loading leave requests...</td>
                    </tr>
                  ) : recentRequests.length === 0 ? (
                    <tr>
                      <td colSpan="7">No leave requests found.</td>
                    </tr>
                  ) : (
                    paginatedRequests.map((request) => (
                      <tr key={request.id}>
                        <td>{request.id}</td>
                        <td className="leave-employee-name">
                          {getEmployeeName(request)}
                        </td>
                        <td>{getDepartmentName(request)}</td>
                        <td>
                          {leaveTypeLabels[request.leaveType] ||
                            request.leaveType}
                        </td>
                        <td>
                          {getDuration(request.startDate, request.endDate)} Days
                        </td>
                        <td>{formatDate(request.startDate)}</td>
                        <td>
                          <span
                            className={`leave-status ${(
                              statusLabels[request.status] || request.status
                            ).toLowerCase()}`}
                          >
                            {statusLabels[request.status] || request.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {!loading && !error && (
              <div className="leave-report-pagination">
                <span>
                  Showing {startItem}-{endItem} of {recentRequests.length} requests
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

export default LeaveReports;
