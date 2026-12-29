import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  FileText,
  UserRound,
} from "lucide-react";
import api from "../../../api/axios";
import "./LeaveRequestDetails.css";

function LeaveRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/leave-requests/my/${id}`);
        setRequest(response.data);
      } catch (err) {
        console.error("Leave request details could not be fetched:", err);
        setError("Leave request could not be found or loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB");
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

  if (loading) {
    return (
      <div className="employee-leave-details-page">
        <p>Loading leave request...</p>
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="employee-leave-details-page">
        <div className="employee-leave-not-found">
          <h2>Leave Request Not Found</h2>
          <p>
            {error || "The leave request you are looking for could not be found."}
          </p>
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
            <span className="employee-leave-details-id">
              {request.id}
            </span>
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
              <strong>{formatDate(request.startDate)}</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <CalendarDays size={20} />
            <div>
              <span>End Date</span>
              <strong>{formatDate(request.endDate)}</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <Clock size={20} />
            <div>
              <span>Duration</span>
              <strong>
                {calculateDays(request.startDate, request.endDate)} day(s)
              </strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <FileText size={20} />
            <div>
              <span>Request Date</span>
              <strong>{formatDate(request.createdAt)}</strong>
            </div>
          </div>

          <div className="employee-leave-detail-item">
            <UserRound size={20} />
            <div>
              <span>Employee</span>
              <strong>{request.employeeName || "-"}</strong>
            </div>
          </div>
        </div>

        <div className="employee-leave-details-reason">
          <h3>Reason for Leave</h3>
          <p>{request.reason || "No reason provided."}</p>
        </div>

        {request.rejectionReason && (
          <div className="employee-leave-details-reason">
            <h3>Rejection Reason</h3>
            <p>{request.rejectionReason}</p>
          </div>
        )}

        <div className="employee-leave-details-info">
          {request.status === "PENDING" && (
            <p>Your leave request is waiting for review.</p>
          )}

          {request.status === "APPROVED" && (
            <p>Your leave request has been approved.</p>
          )}

          {request.status === "REJECTED" && (
            <p>
              Your leave request has been rejected. Please contact HR for
              more information.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeaveRequestDetails;
