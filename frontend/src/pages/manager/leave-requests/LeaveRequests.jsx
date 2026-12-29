import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ClipboardCheck,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Users,
  Plus,
} from "lucide-react";

import api from "../../../api/axios";
import "./LeaveRequests.css";

function LeaveRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/leave-requests/department");

      const departmentRequests = Array.isArray(response.data)
        ? response.data
        : [];

      departmentRequests.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setRequests(departmentRequests);
    } catch (err) {
      console.error("Leave requests fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Leave requests could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const stats = useMemo(
    () => ({
      total: requests.length,
      pending: requests.filter((item) => item.status === "PENDING").length,
      approved: requests.filter((item) => item.status === "APPROVED").length,
      rejected: requests.filter((item) => item.status === "REJECTED").length,
    }),
    [requests]
  );

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (request.employeeName || "").toLowerCase().includes(search) ||
        String(request.employeeId || "").includes(search) ||
        (request.employeeNumber || "").toLowerCase().includes(search) ||
        (request.leaveType || "").toLowerCase().includes(search) ||
        String(request.id).includes(search);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  const handleStatusChange = async (id, status) => {
    const isApprove = status === "APPROVED";

    const message = isApprove
      ? "Are you sure you want to approve this leave request?"
      : "Are you sure you want to reject this leave request?";

    if (!window.confirm(message)) return;

    try {
      setActionLoading(id);
      setError("");

      if (isApprove) {
        await api.patch(`/leave-requests/${id}/approve`);
      } else {
        const rejectionReason = window.prompt(
          "Please enter the rejection reason:"
        );

        if (!rejectionReason || !rejectionReason.trim()) return;

        await api.patch(`/leave-requests/${id}/reject`, {
          rejectionReason: rejectionReason.trim(),
        });
      }

      await fetchRequests();
    } catch (err) {
      console.error("Leave request status update error:", err);
      setError(
        err.response?.data?.message ||
          "Leave request status could not be updated."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const calculateDays = (startDate, endDate) => {
    if (!startDate || !endDate) return "-";

    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    const difference = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );

    return difference >= 0 ? difference + 1 : "-";
  };

  return (
    <div className="manager-leaves-page">
      <div className="manager-leaves-header">
        <div>
          <h1>Leave Requests</h1>
          <p>Review and manage your team's leave requests.</p>
        </div>

        <button
          type="button"
          className="manager-create-leave-button"
          onClick={() => navigate("/manager/leave-requests/create")}
        >
          <Plus size={18} />
          Create Leave Request
        </button>
      </div>

      <div className="manager-leaves-stats">
        <div className="manager-leave-stat-card">
          <div className="manager-leave-stat-icon blue">
            <ClipboardCheck size={22} />
          </div>
          <div>
            <span>Total Requests</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="manager-leave-stat-card">
          <div className="manager-leave-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending</span>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="manager-leave-stat-card">
          <div className="manager-leave-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Approved</span>
            <h2>{stats.approved}</h2>
          </div>
        </div>

        <div className="manager-leave-stat-card">
          <div className="manager-leave-stat-icon red">
            <XCircle size={22} />
          </div>
          <div>
            <span>Rejected</span>
            <h2>{stats.rejected}</h2>
          </div>
        </div>
      </div>

      <div className="manager-leaves-content">
        <div className="manager-leaves-toolbar">
          <div className="manager-leaves-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee, employee number or leave type..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        {error && <p className="manager-leaves-error">{error}</p>}

        <div className="manager-leaves-table-wrapper">
          <table className="manager-leaves-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Days</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8">
                    <div className="manager-leaves-empty">
                      Loading leave requests...
                    </div>
                  </td>
                </tr>
              ) : filteredRequests.length > 0 ? (
                filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <div className="manager-leave-employee">
                        <div className="manager-leave-avatar">
                          <Users size={17} />
                        </div>
                        <div>
                          <strong>{request.employeeName || "-"}</strong>
                          <span>{request.employeeNumber || "-"}</span>
                        </div>
                      </div>
                    </td>

                    <td>{request.leaveType || "-"}</td>
                    <td>{formatDate(request.startDate)}</td>
                    <td>{formatDate(request.endDate)}</td>
                    <td>
                      {calculateDays(request.startDate, request.endDate)}
                    </td>
                    <td>
                      {request.createdAt
                        ? formatDate(request.createdAt.slice(0, 10))
                        : "-"}
                    </td>

                    <td>
                      <span
                        className={`manager-leave-status ${(request.status || "").toLowerCase()}`}
                      >
                        {request.status || "-"}
                      </span>
                    </td>

                    <td>
                      <div className="manager-leave-actions">
                        <button
                          title="View Details"
                          onClick={() =>
                            navigate(`/manager/leave-requests/${request.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        {request.status === "PENDING" && (
                          <>
                            <button
                              className="approve"
                              title="Approve"
                              disabled={actionLoading === request.id}
                              onClick={() =>
                                handleStatusChange(request.id, "APPROVED")
                              }
                            >
                              <CheckCircle size={17} />
                            </button>

                            <button
                              className="reject"
                              title="Reject"
                              disabled={actionLoading === request.id}
                              onClick={() =>
                                handleStatusChange(request.id, "REJECTED")
                              }
                            >
                              <XCircle size={17} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8">
                    <div className="manager-leaves-empty">
                      <ClipboardCheck size={38} />
                      <h3>No Leave Requests Found</h3>
                      <p>Try changing your search or filter.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="manager-leaves-footer">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>
    </div>
  );
}

export default LeaveRequests;
