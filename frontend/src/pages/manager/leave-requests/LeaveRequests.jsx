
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
} from "lucide-react";

import {
  getLeaveRequests,
  updateLeaveRequestStatus,
} from "./leaveRequestsData";

import "./LeaveRequests.css";

function LeaveRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setRequests(getLeaveRequests());
  }, []);

  const stats = useMemo(() => ({
    total: requests.length,
    pending: requests.filter((item) => item.status === "Pending").length,
    approved: requests.filter((item) => item.status === "Approved").length,
    rejected: requests.filter((item) => item.status === "Rejected").length,
  }), [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        request.employeeName.toLowerCase().includes(search) ||
        request.employeeId.toLowerCase().includes(search) ||
        request.leaveType.toLowerCase().includes(search) ||
        request.department.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  const handleStatusChange = (id, status) => {
    const message =
      status === "Approved"
        ? "Are you sure you want to approve this leave request?"
        : "Are you sure you want to reject this leave request?";

    if (!window.confirm(message)) return;

    const updatedRequests = updateLeaveRequestStatus(id, status);
    setRequests(updatedRequests);
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  return (
    <div className="manager-leaves-page">
      <div className="manager-leaves-header">
        <div>
          <h1>Leave Requests</h1>
          <p>Review and manage your team's leave requests.</p>
        </div>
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
              placeholder="Search employee, department or leave type..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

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
              {filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>
                    <div className="manager-leave-employee">
                      <div className="manager-leave-avatar">
                        <Users size={17} />
                      </div>
                      <div>
                        <strong>{request.employeeName}</strong>
                        <span>{request.department}</span>
                      </div>
                    </div>
                  </td>

                  <td>{request.leaveType}</td>
                  <td>{formatDate(request.startDate)}</td>
                  <td>{formatDate(request.endDate)}</td>
                  <td>{request.days}</td>
                  <td>{formatDate(request.requestDate)}</td>

                  <td>
                    <span
                      className={`manager-leave-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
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

                      {request.status === "Pending" && (
                        <>
                          <button
                            className="approve"
                            title="Approve"
                            onClick={() =>
                              handleStatusChange(request.id, "Approved")
                            }
                          >
                            <CheckCircle size={17} />
                          </button>

                          <button
                            className="reject"
                            title="Reject"
                            onClick={() =>
                              handleStatusChange(request.id, "Rejected")
                            }
                          >
                            <XCircle size={17} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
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
