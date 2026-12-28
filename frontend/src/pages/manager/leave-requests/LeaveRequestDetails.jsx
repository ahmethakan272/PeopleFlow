
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  UserRound,
  Building2,
  FileText,
  CheckCircle,
  XCircle,
  ClipboardCheck,
} from "lucide-react";

import {
  getLeaveRequestById,
  updateLeaveRequestStatus,
} from "./leaveRequestsData";

import "./LeaveRequestDetails.css";

function LeaveRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);

  useEffect(() => {
    setRequest(getLeaveRequestById(id));
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const handleStatusChange = (status) => {
    const message =
      status === "Approved"
        ? "Are you sure you want to approve this leave request?"
        : "Are you sure you want to reject this leave request?";

    if (!window.confirm(message)) return;

    const updatedRequests = updateLeaveRequestStatus(id, status);
    const updatedRequest = updatedRequests.find(
      (item) => item.id === id
    );

    setRequest(updatedRequest);
  };

  if (!request) {
    return (
      <div className="manager-leave-details-page">
        <button
          className="manager-leave-back-button"
          onClick={() => navigate("/manager/leave-requests")}
        >
          <ArrowLeft size={18} />
          Back to Leave Requests
        </button>

        <div className="manager-leave-not-found">
          <ClipboardCheck size={42} />
          <h2>Leave Request Not Found</h2>
          <p>The leave request you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="manager-leave-details-page">
      <div className="manager-leave-details-header">
        <button
          className="manager-leave-back-button"
          onClick={() => navigate("/manager/leave-requests")}
        >
          <ArrowLeft size={18} />
          Back to Leave Requests
        </button>

        <div>
          <span className="manager-leave-details-label">
            Leave Request Details
          </span>
          <h1>{request.employeeName}</h1>
          <p>Review the employee's leave request information.</p>
        </div>
      </div>

      <div className="manager-leave-details-card">
        <div className="manager-leave-details-top">
          <div className="manager-leave-details-icon">
            <CalendarDays size={30} />
          </div>

          <div>
            <h2>{request.leaveType}</h2>
            <span>{request.id}</span>
          </div>

          <span
            className={`manager-leave-status ${request.status.toLowerCase()}`}
          >
            {request.status}
          </span>
        </div>

        <div className="manager-leave-details-divider" />

        <div className="manager-leave-details-grid">
          <div className="manager-leave-detail-item">
            <UserRound size={19} />
            <div>
              <span>Employee</span>
              <strong>{request.employeeName}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <Building2 size={19} />
            <div>
              <span>Department</span>
              <strong>{request.department}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <CalendarDays size={19} />
            <div>
              <span>Start Date</span>
              <strong>{formatDate(request.startDate)}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <CalendarDays size={19} />
            <div>
              <span>End Date</span>
              <strong>{formatDate(request.endDate)}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <Clock size={19} />
            <div>
              <span>Total Days</span>
              <strong>{request.days} day(s)</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <CalendarDays size={19} />
            <div>
              <span>Request Date</span>
              <strong>{formatDate(request.requestDate)}</strong>
            </div>
          </div>
        </div>

        <div className="manager-leave-reason">
          <div className="manager-leave-reason-title">
            <FileText size={19} />
            <h3>Leave Reason</h3>
          </div>

          <p>{request.reason || "No reason provided."}</p>
        </div>

        {request.status === "Pending" && (
          <div className="manager-leave-decision">
            <h3>Review Request</h3>
            <p>Choose whether to approve or reject this leave request.</p>

            <div className="manager-leave-decision-actions">
              <button
                className="manager-leave-approve-button"
                onClick={() => handleStatusChange("Approved")}
              >
                <CheckCircle size={18} />
                Approve Request
              </button>

              <button
                className="manager-leave-reject-button"
                onClick={() => handleStatusChange("Rejected")}
              >
                <XCircle size={18} />
                Reject Request
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LeaveRequestDetails;
