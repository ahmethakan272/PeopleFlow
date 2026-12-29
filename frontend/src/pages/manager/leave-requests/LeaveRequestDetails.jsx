import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  UserRound,
  FileText,
  CheckCircle,
  XCircle,
  ClipboardCheck,
} from "lucide-react";

import api from "../../../api/axios";
import "./LeaveRequestDetails.css";

function LeaveRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/leave-requests/${id}`);
        setRequest(response.data);
      } catch (err) {
        console.error("Leave request detail error:", err);
        setError(
          err.response?.data?.message ||
          "Leave request details could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) return "Not specified";

    return new Date(dateTime).toLocaleString("en-GB");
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

  const handleStatusChange = async (status) => {
    const isApprove = status === "APPROVED";

    const message = isApprove
      ? "Are you sure you want to approve this leave request?"
      : "Are you sure you want to reject this leave request?";

    if (!window.confirm(message)) return;

    try {
      setActionLoading(true);
      setError("");

      if (isApprove) {
        await api.patch(`/leave-requests/${id}/approve`);
      } else {
        const rejectionReason = window.prompt(
          "Please enter the rejection reason:"
        );

        if (!rejectionReason || !rejectionReason.trim()) {
          return;
        }

        await api.patch(`/leave-requests/${id}/reject`, {
          rejectionReason: rejectionReason.trim(),
        });
      }

      const response = await api.get(`/leave-requests/${id}`);
      setRequest(response.data);
    } catch (err) {
      console.error("Leave request status update error:", err);
      setError(
        err.response?.data?.message ||
        "Leave request status could not be updated."
      );
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="manager-leave-details-page">
        <p>Loading leave request...</p>
      </div>
    );
  }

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
          <p>{error || "The leave request you are looking for does not exist."}</p>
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
          <h1>{request.employeeName || "Employee"}</h1>
          <p>Review the employee's leave request information.</p>
        </div>
      </div>

      {error && <p className="manager-leaves-error">{error}</p>}

      <div className="manager-leave-details-card">
        <div className="manager-leave-details-top">
          <div className="manager-leave-details-icon">
            <CalendarDays size={30} />
          </div>

          <div>
            <h2>{request.leaveType}</h2>
            <span>Request #{request.id}</span>
          </div>

          <span
            className={`manager-leave-status ${(request.status || "").toLowerCase()}`}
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
              <strong>{request.employeeName || "-"}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <UserRound size={19} />
            <div>
              <span>Employee Number</span>
              <strong>{request.employeeNumber || "-"}</strong>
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
              <strong>
                {calculateDays(request.startDate, request.endDate)} day(s)
              </strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <CalendarDays size={19} />
            <div>
              <span>Request Date</span>
              <strong>{formatDateTime(request.createdAt)}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <CalendarDays size={19} />
            <div>
              <span>Last Updated</span>
              <strong>{formatDateTime(request.updatedAt)}</strong>
            </div>
          </div>

          <div className="manager-leave-detail-item">
            <Clock size={19} />
            <div>
              <span>Reviewed At</span>
              <strong>{formatDateTime(request.reviewedAt)}</strong>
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

        {request.rejectionReason && (
          <div className="manager-leave-reason">
            <div className="manager-leave-reason-title">
              <XCircle size={19} />
              <h3>Rejection Reason</h3>
            </div>

            <p>{request.rejectionReason}</p>
          </div>
        )}

        {request.status === "PENDING" && (
          <div className="manager-leave-decision">
            <h3>Review Request</h3>
            <p>Choose whether to approve or reject this leave request.</p>

            <div className="manager-leave-decision-actions">
              <button
                className="manager-leave-approve-button"
                disabled={actionLoading}
                onClick={() => handleStatusChange("APPROVED")}
              >
                <CheckCircle size={18} />
                Approve Request
              </button>

              <button
                className="manager-leave-reject-button"
                disabled={actionLoading}
                onClick={() => handleStatusChange("REJECTED")}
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

