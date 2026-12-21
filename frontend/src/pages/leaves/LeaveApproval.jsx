
import { useEffect, useMemo, useState } from "react";
import "./LeaveApproval.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";
import {
  ArrowLeft,
  Clock3,
  CheckCircle2,
  XCircle,
  Eye,
  Check,
  X,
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

function formatDate(date) {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US");
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  return Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

function LeaveApproval() {
  const [requests, setRequests] = useState([]);
  const [approvedCount, setApprovedCount] = useState(0);
  const [rejectedCount, setRejectedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const [pendingResponse, allResponse] = await Promise.all([
        api.get("/leave-requests/pending"),
        api.get("/leave-requests"),
      ]);

      setRequests(pendingResponse.data);

      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const approved = allResponse.data.filter((request) => {
        if (request.status !== "APPROVED" || !request.reviewedAt) {
          return false;
        }

        const reviewedDate = new Date(request.reviewedAt);

        return (
          reviewedDate.getMonth() === currentMonth &&
          reviewedDate.getFullYear() === currentYear
        );
      });

      const rejected = allResponse.data.filter((request) => {
        if (request.status !== "REJECTED" || !request.reviewedAt) {
          return false;
        }

        const reviewedDate = new Date(request.reviewedAt);

        return (
          reviewedDate.getMonth() === currentMonth &&
          reviewedDate.getFullYear() === currentYear
        );
      });

      setApprovedCount(approved.length);
      setRejectedCount(rejected.length);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "An error occurred while loading leave requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    const searchValue = search.toLowerCase();

    return requests.filter(
      (request) =>
        request.employeeName?.toLowerCase().includes(searchValue) ||
        request.employeeNumber?.toLowerCase().includes(searchValue) ||
        String(request.id).includes(searchValue)
    );
  }, [requests, search]);

  const handleApprove = async (id) => {
    if (!window.confirm("Are you sure you want to approve this leave request?")) {
      return;
    }

    try {
      setProcessingId(id);

      await api.patch(`/leave-requests/${id}/approve`);

      await fetchRequests();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "An error occurred while approving the request."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    const rejectionReason = window.prompt(
      "Please enter the reason for rejecting this request:"
    );

    if (!rejectionReason || !rejectionReason.trim()) {
      return;
    }

    try {
      setProcessingId(id);

      await api.patch(`/leave-requests/${id}/reject`, {
        rejectionReason: rejectionReason.trim(),
      });

      await fetchRequests();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "An error occurred while rejecting the request."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const totalPending = requests.length;

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="approval-main">
        <Topbar
          title="Leave Approval"
          subtitle="Review and manage pending employee leave requests."
        />

        <section className="approval-content">
          <div className="approval-heading">
            <div>
              <h1>Leave Approval</h1>
              <p>Review and manage pending employee leave requests.</p>
            </div>

            <Link to="/leaves" className="approval-back-button">
              <ArrowLeft size={16} />
              Back to Leave Requests
            </Link>
          </div>

          <div className="approval-stats">
            <div className="approval-stat-card">
              <div className="approval-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <span>Pending Requests</span>
                <strong>{totalPending}</strong>
                <small>Awaiting your review</small>
              </div>
            </div>

            <div className="approval-stat-card">
              <div className="approval-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Approved This Month</span>
                <strong>{approvedCount}</strong>
                <small>Successfully approved</small>
              </div>
            </div>

            <div className="approval-stat-card">
              <div className="approval-stat-icon red">
                <XCircle size={21} />
              </div>
              <div>
                <span>Rejected This Month</span>
                <strong>{rejectedCount}</strong>
                <small>Requests declined</small>
              </div>
            </div>
          </div>

          <section className="approval-table-panel">
            <div className="approval-table-heading">
              <div>
                <h2>Pending Requests</h2>
                <p>Leave requests waiting for approval</p>
              </div>

              <span className="approval-count">
                {totalPending} Pending
              </span>
            </div>

            <div className="approval-filters">
              <input
                type="text"
                placeholder="Search employee or request ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="approval-table-wrapper">
              <table className="approval-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>LEAVE TYPE</th>
                    <th>DATES</th>
                    <th>DURATION</th>
                    <th>SUBMITTED</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6">Loading pending requests...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="6">{error}</td>
                    </tr>
                  ) : filteredRequests.length === 0 ? (
                    <tr>
                      <td colSpan="6">No pending leave requests found.</td>
                    </tr>
                  ) : (
                    filteredRequests.map((request) => (
                      <tr key={request.id}>
                        <td>
                          <div className="approval-employee">
                            <div className="approval-employee-avatar">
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

                        <td>
                          {formatDate(request.startDate)}
                          {" – "}
                          {formatDate(request.endDate)}
                        </td>

                        <td>
                          {calculateDays(request.startDate, request.endDate)} days
                        </td>

                        <td>
                          {formatDate(request.createdAt?.slice(0, 10))}
                        </td>

                        <td>
                          <div className="approval-actions">
                            <Link
                              to={`/leaves/${request.id}`}
                              className="approval-view"
                            >
                              <Eye size={14} />
                              View
                            </Link>

                            <button
                              type="button"
                              className="approval-reject"
                              onClick={() => handleReject(request.id)}
                              disabled={processingId === request.id}
                            >
                              <X size={14} />
                              Reject
                            </button>

                            <button
                              type="button"
                              className="approval-approve"
                              onClick={() => handleApprove(request.id)}
                              disabled={processingId === request.id}
                            >
                              <Check size={14} />
                              Approve
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="approval-pagination">
              <span>
                Showing {filteredRequests.length} of {requests.length} pending requests
              </span>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default LeaveApproval;
