import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock, FileText, UserRound } from "lucide-react";
import { getLeaveRequestById } from "./leaveRequestsData";
import "./LeaveRequestDetails.css";

function LeaveRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const request = getLeaveRequestById(id);

  if (!request) {
    return (
      <div className="employee-leave-details-page">
        <div className="employee-leave-not-found">
          <h2>Leave Request Not Found</h2>
          <p>The leave request you are looking for could not be found.</p>
          <button onClick={() => navigate("/employee/my-leave-requests")}>
            <ArrowLeft size={17} />
            Back to Leave Requests
          </button>
        </div>
      </div>
    );
  }

  const statusClass = request.status?.toLowerCase() || "pending";

  return (
    <div className="employee-leave-details-page">
      <div className="employee-leave-details-header">
        <div>
          <h1>Leave Request Details</h1>
          <p>View the details and current status of your leave request.</p>
        </div>

        <button
          className="employee-leave-details-back"
          onClick={() => navigate("/employee/my-leave-requests")}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <div className="employee-leave-details-card">
        <div className="employee-leave-details-title">
          <div>
            <span className="employee-leave-details-id">{request.id}</span>
            <h2>{request.leaveType}</h2>
          </div>

          <span className={`employee-leave-details-status ${statusClass}`}>
            {request.status}
          </span>
        </div>

        <div className="employee-leave-details-grid">
          <div className="employee-leave-detail-item">
            <CalendarDays size={20} />
            <div>
              <span>Start Date</span>
              <strong>{request.startDate}</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <CalendarDays size={20} />
            <div>
              <span>End Date</span>
              <strong>{request.endDate}</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <Clock size={20} />
            <div>
              <span>Duration</span>
              <strong>{request.days} day(s)</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <FileText size={20} />
            <div>
              <span>Request Date</span>
              <strong>{request.requestDate}</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <UserRound size={20} />
            <div>
              <span>Employee</span>
              <strong>{request.employeeName || "John Smith"}</strong>
            </div>
          </div>
        </div>

        <div className="employee-leave-details-reason">
          <h3>Reason for Leave</h3>
          <p>{request.reason || "No reason provided."}</p>
        </div>

        <div className="employee-leave-details-info">
          {request.status === "Pending" && (
            <p>Your leave request is waiting for review.</p>
          )}

          {request.status === "Approved" && (
            <p>Your leave request has been approved.</p>
          )}

          {request.status === "Rejected" && (
            <p>Your leave request has been rejected. Please contact HR for more information.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeaveRequestDetails;