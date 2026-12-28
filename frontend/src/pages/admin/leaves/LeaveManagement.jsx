import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./LeaveManagement.css";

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

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  return Math.max(
    0,
    Math.floor((end.getTime() - start.getTime()) / 86400000) + 1
  );
}

function LeaveManagement() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = roles.some((role) =>
    ["ADMIN", "HR"].includes(role)
  );
  const canReview = roles.some((role) =>
    ["ADMIN", "HR", "MANAGER"].includes(role)
  );

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    setError("");

    try {
      const endpoint = roles.includes("MANAGER")
        ? "/leave-requests/department"
        : "/leave-requests";

      const response = await api.get(endpoint);
      setRequests(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave requests could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(
    () => ({
      total: requests.length,
      pending: requests.filter((r) => r.status === "PENDING").length,
      approved: requests.filter((r) => r.status === "APPROVED").length,
      rejected: requests.filter((r) => r.status === "REJECTED").length,
    }),
    [requests]
  );

  const filteredRequests = useMemo(() => {
    const searchText = search.toLowerCase();

    return requests.filter((request) => {
      const employeeName = request.employeeName || "";
      const employeeNumber = request.employeeNumber || "";

      const searchMatch =
        employeeName.toLowerCase().includes(searchText) ||
        employeeNumber.toLowerCase().includes(searchText);

      const statusMatch =
        statusFilter === "ALL" || request.status === statusFilter;

      const typeMatch =
        typeFilter === "ALL" || request.leaveType === typeFilter;

      return searchMatch && statusMatch && typeMatch;
    });
  }, [requests, search, statusFilter, typeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / itemsPerPage)
  );

  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleApprove = async (id) => {
    if (!window.confirm("Are you sure you want to approve this request?")) {
      return;
    }

    setProcessingId(id);
    setError("");

    try {
      await api.patch(`/leave-requests/${id}/approve`);
      await fetchRequests();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be approved."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this leave request?")) {
      return;
    }

    setProcessingId(id);
    setError("");

    try {
      await api.delete(`/leave-requests/${id}`);

      const updatedRequests = requests.filter(
        (request) => String(request.id) !== String(id)
      );

      setRequests(updatedRequests);

      const newTotalPages = Math.max(
        1,
        Math.ceil(
          updatedRequests.filter((request) => {
            const searchText = search.toLowerCase();
            const name = (request.employeeName || "").toLowerCase();
            const number = (request.employeeNumber || "").toLowerCase();

            return (
              (name.includes(searchText) || number.includes(searchText)) &&
              (statusFilter === "ALL" ||
                request.status === statusFilter) &&
              (typeFilter === "ALL" ||
                request.leaveType === typeFilter)
            );
          }).length / itemsPerPage
        )
      );

      setCurrentPage((page) => Math.min(page, newTotalPages));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be deleted."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <div className="leave-page">
      <div className="leave-page-header">
        <div>
          <h1>Leave Management</h1>
          <p>Review and manage employee leave requests.</p>
        </div>

        {canManage && (
          <button
            className="leave-create-btn"
            onClick={() => navigate("/admin/leave-requests/create")}
          >
            <Plus size={18} />
            Create Request
          </button>
        )}
      </div>

      <div className="leave-stats">
        <div className="leave-stat-card">
          <div className="leave-stat-icon total">
            <ClipboardList size={21} />
          </div>
          <div>
            <span>Total Requests</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="leave-stat-card">
          <div className="leave-stat-icon pending">
            <Clock size={21} />
          </div>
          <div>
            <span>Pending</span>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="leave-stat-card">
          <div className="leave-stat-icon approved">
            <CheckCircle size={21} />
          </div>
          <div>
            <span>Approved</span>
            <h2>{stats.approved}</h2>
          </div>
        </div>

        <div className="leave-stat-card">
          <div className="leave-stat-icon rejected">
            <XCircle size={21} />
          </div>
          <div>
            <span>Rejected</span>
            <h2>{stats.rejected}</h2>
          </div>
        </div>
      </div>

      <div className="leave-content">
        <div className="leave-toolbar">
          <div className="leave-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee or employee number..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="leave-filters">
            <div className="leave-filter">
              <Filter size={16} />
              <select
                value={statusFilter}
                onChange={(e) =>
                  handleFilterChange(setStatusFilter, e.target.value)
                }
              >
                <option value="ALL">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div className="leave-filter">
              <CalendarDays size={16} />
              <select
                value={typeFilter}
                onChange={(e) =>
                  handleFilterChange(setTypeFilter, e.target.value)
                }
              >
                <option value="ALL">All Leave Types</option>
                {Object.entries(leaveTypeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {error && <p className="leave-error">{error}</p>}

        <div className="leave-table-wrapper">
          <table className="leave-table">
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>LEAVE TYPE</th>
                <th>LEAVE PERIOD</th>
                <th>DAYS</th>
                <th>REQUEST DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="leave-empty">
                    Loading leave requests...
                  </td>
                </tr>
              ) : (
                <>
                  {paginatedRequests.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <div className="leave-employee">
                          <div className="leave-avatar">
                            {(request.employeeName || "?").charAt(0)}
                          </div>
                          <div>
                            <strong>{request.employeeName || "—"}</strong>
                            <span>{request.employeeNumber || "—"}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        {leaveTypeLabels[request.leaveType] ||
                          request.leaveType}
                      </td>

                      <td>
                        <div className="leave-period">
                          <strong>{formatDate(request.startDate)}</strong>
                          <span>to {formatDate(request.endDate)}</span>
                        </div>
                      </td>

                      <td>
                        <strong>
                          {calculateDays(request.startDate, request.endDate)} days
                        </strong>
                      </td>

                      <td>
                        {formatDate(request.createdAt?.slice(0, 10))}
                      </td>

                      <td>
                        <span
                          className={`leave-status ${(request.status || "unknown").toLowerCase()}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td>
                        <div className="leave-actions">
                          <button
                            className="leave-action-btn view"
                            title="View details"
                            onClick={() =>
                              navigate(`/admin/leave-requests/${request.id}`)
                            }
                          >
                            <Eye size={17} />
                          </button>

                          {canManage && request.status === "PENDING" && (
                            <button
                              className="leave-action-btn edit"
                              title="Edit request"
                              onClick={() =>
                                navigate(
                                  `/admin/leave-requests/${request.id}/edit`
                                )
                              }
                            >
                              <Pencil size={17} />
                            </button>
                          )}

                          {isAdmin && (
                            <button
                              className="leave-action-btn delete"
                              title="Delete request"
                              disabled={processingId === request.id}
                              onClick={() => handleDelete(request.id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          )}

                          {canReview && request.status === "PENDING" && (
                            <button
                              className="leave-action-btn approve"
                              title="Approve"
                              disabled={processingId === request.id}
                              onClick={() => handleApprove(request.id)}
                            >
                              <Check size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {paginatedRequests.length === 0 && (
                    <tr>
                      <td colSpan="7" className="leave-empty">
                        No leave requests found.
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="leave-pagination">
          <span>
            Showing{" "}
            {filteredRequests.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}
            {" - "}
            {Math.min(currentPage * itemsPerPage, filteredRequests.length)}
            {" of "}
            {filteredRequests.length} requests
          </span>

          <div className="leave-pagination-buttons">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeaveManagement;
