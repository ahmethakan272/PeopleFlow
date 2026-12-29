import { useEffect, useState } from "react";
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

import api from "../../../api/axios";
import "./MyLeaveRequests.css";

function MyLeaveRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaveRequests = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/leave-requests/my");
        setRequests(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Leave requests could not be fetched:", err);
        setError("Leave requests could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaveRequests();
  }, []);

  const stats = {
    total: requests.length,
    pending: requests.filter((request) => request.status === "PENDING").length,
    approved: requests.filter((request) => request.status === "APPROVED").length,
    rejected: requests.filter((request) => request.status === "REJECTED").length,
  };

  const calculateDays = (startDate, endDate) => {
    if (!startDate || !endDate) return "-";

    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    const difference = Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    return difference >= 0 ? difference + 1 : "-";
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-GB");
  };

  const filteredRequests = requests.filter((request) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      String(request.id).toLowerCase().includes(search) ||
      (request.leaveType || "").toLowerCase().includes(search) ||
      (request.reason || "").toLowerCase().includes(search);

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
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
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
              {loading ? (
                <tr>
                  <td colSpan="8" className="employee-leaves-empty">
                    Loading leave requests...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="8" className="employee-leaves-empty">
                    {error}
                  </td>
                </tr>
              ) : filteredRequests.length > 0 ? (
                filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.leaveType}</td>
                    <td>{formatDate(request.startDate)}</td>
                    <td>{formatDate(request.endDate)}</td>
                    <td>
                      {calculateDays(request.startDate, request.endDate)}
                    </td>
                    <td>{formatDate(request.createdAt)}</td>
                    <td>
                      <span
                        className={`employee-leave-status ${(
                          request.status || ""
                        ).toLowerCase()}`}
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
                ))
              ) : (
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
