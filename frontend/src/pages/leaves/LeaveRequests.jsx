import { useEffect, useMemo, useState } from "react";
import "./LeaveRequests.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Download,
  ClipboardCheck,
} from "lucide-react";

const leaveTypeLabels = {
  ANNUAL: "Annual Leave",
  SICK: "Sick Leave",
  MATERNITY: "Maternity Leave",
  PATERNITY: "Paternity Leave",
  UNPAID: "Unpaid Leave",
  MARRIAGE: "Marriage Leave",
  BEREAVEMENT: "Bereavement Leave",
  OTHER: "Other",
};

const statusLabels = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("tr-TR");
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  return Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

function LeaveRequests() {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const requestsPerPage = 10;

  useEffect(() => {
    const fetchLeaveRequests = async () => {
      try {
        setLoading(true);
        const response = await api.get("/leave-requests");
        setLeaveRequests(response.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "İzin talepleri yüklenirken bir hata oluştu."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLeaveRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    return leaveRequests.filter((request) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        String(request.id).includes(searchValue) ||
        request.employeeName?.toLowerCase().includes(searchValue) ||
        request.employeeNumber?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [leaveRequests, search, statusFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);
  const startIndex = (currentPage - 1) * requestsPerPage;
  const paginatedRequests = filteredRequests.slice(
    startIndex,
    startIndex + requestsPerPage
  );

  const startItem =
    filteredRequests.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + requestsPerPage,
    filteredRequests.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const pendingCount = leaveRequests.filter(
    (request) => request.status === "PENDING"
  ).length;

  const approvedCount = leaveRequests.filter(
    (request) => request.status === "APPROVED"
  ).length;

  const rejectedCount = leaveRequests.filter(
    (request) => request.status === "REJECTED"
  ).length;

  const handleExport = () => {
    const headers = [
      "Request ID",
      "Employee",
      "Employee Number",
      "Leave Type",
      "Start Date",
      "End Date",
      "Days",
      "Status",
    ];

    const rows = filteredRequests.map((request) => [
      request.id,
      request.employeeName,
      request.employeeNumber,
      leaveTypeLabels[request.leaveType] || request.leaveType,
      request.startDate,
      request.endDate,
      calculateDays(request.startDate, request.endDate),
      statusLabels[request.status] || request.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(";")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "leave-requests.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Leave Management"
          subtitle="Manage and review employee leave requests"
        />

        <section className="leave-requests-content">
          <div className="leave-page-heading">
            <div>
              <h1>Leave Requests</h1>
              <p>View and manage all employee leave applications.</p>
            </div>

            <div className="leave-page-actions">
              <Link to="/leave-approval" className="leave-approval-button">
                <ClipboardCheck size={16} />
                Leave Approval
              </Link>

              <Link to="/leaves/new" className="leave-create-button">
                + New Leave Request
              </Link>
            </div>
          </div>

          <div className="leave-stats-grid">
            <div className="leave-stat-card">
              <div className="leave-stat-icon blue">
                <ClipboardList size={21} />
              </div>
              <div>
                <span>Total Requests</span>
                <h3>{leaveRequests.length}</h3>
              </div>
            </div>

            <div className="leave-stat-card">
              <div className="leave-stat-icon orange">
                <Clock size={21} />
              </div>
              <div>
                <span>Pending Requests</span>
                <h3>{pendingCount}</h3>
              </div>
            </div>

            <div className="leave-stat-card">
              <div className="leave-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Approved Requests</span>
                <h3>{approvedCount}</h3>
              </div>
            </div>

            <div className="leave-stat-card">
              <div className="leave-stat-icon red">
                <XCircle size={21} />
              </div>
              <div>
                <span>Rejected Requests</span>
                <h3>{rejectedCount}</h3>
              </div>
            </div>
          </div>

          <section className="leave-table-panel">
            <div className="leave-table-heading">
              <div>
                <h2>All Leave Requests</h2>
                <p>Recent employee leave applications</p>
              </div>

              <button
                className="leave-export-button"
                onClick={handleExport}
                disabled={filteredRequests.length === 0}
              >
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="leave-filters">
              <input
                type="text"
                placeholder="Search employee or request ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div className="leave-table-wrapper">
              <table className="leave-table">
                <thead>
                  <tr>
                    <th>REQUEST ID</th>
                    <th>EMPLOYEE</th>
                    <th>LEAVE TYPE</th>
                    <th>START DATE</th>
                    <th>END DATE</th>
                    <th>DAYS</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="8">Loading leave requests...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="8">{error}</td>
                    </tr>
                  ) : filteredRequests.length === 0 ? (
                    <tr>
                      <td colSpan="8">No leave requests found.</td>
                    </tr>
                  ) : (
                    paginatedRequests.map((request) => (
                      <tr key={request.id}>
                        <td className="leave-request-id">
                          LR-{String(request.id).padStart(4, "0")}
                        </td>

                        <td>
                          <div className="leave-employee">
                            <div className="leave-avatar">
                              {request.employeeName
                                ?.split(" ")
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase()}
                            </div>

                            <div>
                              <strong>{request.employeeName}</strong>
                              <span>{request.employeeNumber}</span>
                            </div>
                          </div>
                        </td>

                        <td>
                          {leaveTypeLabels[request.leaveType] ||
                            request.leaveType}
                        </td>

                        <td>{formatDate(request.startDate)}</td>
                        <td>{formatDate(request.endDate)}</td>
                        <td>
                          {calculateDays(request.startDate, request.endDate)}
                        </td>

                        <td>
                          <span
                            className={`leave-status ${request.status?.toLowerCase()}`}
                          >
                            {statusLabels[request.status] || request.status}
                          </span>
                        </td>

                        <td>
                          <Link
                            to={`/leaves/${request.id}`}
                            className="leave-view-button"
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

            <div className="leave-pagination">
              <span>
                Showing {startItem}-{endItem} of {filteredRequests.length} requests
              </span>

              {totalPages > 1 && (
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
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default LeaveRequests;
