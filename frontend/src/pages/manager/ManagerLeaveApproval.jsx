
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Check,
  X,
  ClipboardList,
  Clock,
} from "lucide-react";

import "./ManagerLeaveApproval.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";

function ManagerLeaveApproval() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/leave-requests/department");
      setRequests(response.data || []);
    } catch (err) {
      console.error("Failed to fetch department leave requests:", err);

      setError(
        err.response?.data?.message ||
        "Failed to load department leave requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  const calculateDuration = (startDate, endDate) => {
    if (!startDate || !endDate) return "-";

    const start = new Date(startDate);
    const end = new Date(endDate);

    const difference =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    return `${difference} day${difference !== 1 ? "s" : ""}`;
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "APPROVED":
        return "mla-status-approved";
      case "REJECTED":
        return "mla-status-rejected";
      case "PENDING":
        return "mla-status-pending";
      default:
        return "";
    }
  };

  const pendingCount = requests.filter(
    (request) => request.status === "PENDING"
  ).length;

  return (
    <div className="mla-page">
      <Sidebar />

      <main className="mla-main">
        <Topbar
          title="Department Leave Approval"
          subtitle="Review leave requests from your department"
        />

        <section className="mla-content">
          <div className="mla-header">
            <div>
              <h1>Department Leave Requests</h1>
              <p>
                View all leave requests and manage pending requests.
              </p>
            </div>
          </div>

          <div className="mla-stats">
            <div className="mla-stat-card">
              <div className="mla-stat-icon">
                <ClipboardList size={23} />
              </div>

              <div>
                <span>Total Requests</span>
                <h3>{requests.length}</h3>
              </div>
            </div>

            <div className="mla-stat-card">
              <div className="mla-stat-icon">
                <Clock size={23} />
              </div>

              <div>
                <span>Pending Requests</span>
                <h3>{pendingCount}</h3>
              </div>
            </div>
          </div>

          <div className="mla-table-container">
            <div className="mla-table-header">
              <h2>All Department Requests</h2>
              <span>{requests.length} requests</span>
            </div>

            {loading ? (
              <div className="mla-empty-state">
                Loading leave requests...
              </div>
            ) : error ? (
              <div className="mla-empty-state mla-error">
                {error}
              </div>
            ) : requests.length === 0 ? (
              <div className="mla-empty-state">
                No leave requests in your department.
              </div>
            ) : (
              <div className="mla-table-responsive">
                <table className="mla-table">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Leave Type</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Duration</th>
                      <th>Submitted</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {requests.map((request) => (
                      <tr key={request.id}>
                        <td>
                          <div className="mla-employee-name">
                            {request.employeeName ||
                              request.employee?.fullName ||
                              request.employee?.firstName ||
                              "-"}
                          </div>
                        </td>

                        <td>{request.leaveType || "-"}</td>
                        <td>{formatDate(request.startDate)}</td>
                        <td>{formatDate(request.endDate)}</td>

                        <td>
                          {calculateDuration(
                            request.startDate,
                            request.endDate
                          )}
                        </td>

                        <td>{formatDate(request.createdAt)}</td>

                        <td>
                          <span
                            className={`mla-status ${getStatusClass(
                              request.status
                            )}`}
                          >
                            {request.status || "-"}
                          </span>
                        </td>

                        <td>
                          <div className="mla-actions">
                            <Link
                              to={`/leaves/${request.id}`}
                              className="mla-action-button mla-view"
                              title="View"
                            >
                              <Eye size={15} />
                              <span>View</span>
                            </Link>

                            {request.status === "PENDING" && (
                              <>
                                <button
                                  type="button"
                                  className="mla-action-button mla-approve"
                                  title="Approve"
                                >
                                  <Check size={15} />
                                  <span>Approve</span>
                                </button>

                                <button
                                  type="button"
                                  className="mla-action-button mla-reject"
                                  title="Reject"
                                >
                                  <X size={15} />
                                  <span>Reject</span>
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default ManagerLeaveApproval;
