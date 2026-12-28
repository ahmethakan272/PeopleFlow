import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Eye,
  Plus,
} from "lucide-react";

import {
  getLeaveRequests,
  getLeaveRequestStats,
} from "./leaveRequestsData";

import "./MyLeaveRequests.css";

function MyLeaveRequests() {
  const navigate = useNavigate();

  const [requests] = useState(getLeaveRequests);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const stats = getLeaveRequestStats();

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.leaveType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.reason.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || request.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="employee-leaves-page">
      <div className="employee-leaves-header">
        <div>
          <h1>My Leave Requests</h1>
          <p>Submit and track your leave requests.</p>
        </div>

        <button
          className="employee-add-leave-btn"
          onClick={() => navigate("/employee/my-leave-requests/create")}
        >
          <Plus size={18} />
          New Leave Request
        </button>
      </div>

      <div className="employee-leave-stats">
        <div className="employee-leave-stat-card">
          <div className="employee-leave-stat-icon blue">
            <CalendarDays size={22} />
          </div>
          <div>
            <span>Total Requests</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="employee-leave-stat-card">
          <div className="employee-leave-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending</span>
            <h3>{stats.pending}</h3>
          </div>
        </div>

        <div className="employee-leave-stat-card">
          <div className="employee-leave-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Approved</span>
            <h3>{stats.approved}</h3>
          </div>
        </div>

        <div className="employee-leave-stat-card">
          <div className="employee-leave-stat-icon red">
            <XCircle size={22} />
          </div>
          <div>
            <span>Rejected</span>
            <h3>{stats.rejected}</h3>
          </div>
        </div>
      </div>

      <div className="employee-leaves-card">
        <div className="employee-leaves-toolbar">
          <div className="employee-leaves-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search leave requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="employee-leaves-table-wrapper">
          <table className="employee-leaves-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Days</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{request.leaveType}</td>
                  <td>{request.startDate}</td>
                  <td>{request.endDate}</td>
                  <td>{request.days}</td>
                  <td>{request.requestDate}</td>
                  <td>
                    <span
                      className={`employee-leave-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="employee-leave-view-btn"
                      onClick={() =>
                        navigate(`/employee/my-leave-requests/${request.id}`)
                      }
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="8" className="employee-leaves-empty">
                    No leave requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyLeaveRequests;