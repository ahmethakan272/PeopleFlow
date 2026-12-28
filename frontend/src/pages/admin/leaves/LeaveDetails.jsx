import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Check, X } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./LeaveDetails.css";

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

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const difference = end.getTime() - start.getTime();

  return difference < 0
    ? 0
    : Math.floor(difference / (1000 * 60 * 60 * 24)) + 1;
}

function LeaveDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles } = useAuth();

  const canManage = roles.some((role) =>
    ["ADMIN", "HR"].includes(role)
  );
  const canReview = roles.some((role) =>
    ["ADMIN", "HR", "MANAGER"].includes(role)
  );

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rejecting, setRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/leave-requests/${id}`);
        setRequest(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Leave request could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const handleApprove = async () => {
    if (!window.confirm("Are you sure you want to approve this request?")) {
      return;
    }

    setProcessing(true);
    setError("");

    try {
      const response = await api.patch(
        `/leave-requests/${id}/approve`
      );
      setRequest(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be approved."
      );
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    const reason = rejectionReason.trim();

    if (!reason) {
      setError("Rejection reason is required.");
      return;
    }

    if (reason.length > 500) {
      setError("Rejection reason cannot exceed 500 characters.");
      return;
    }

    setProcessing(true);
    setError("");

    try {
      const response = await api.patch(
        `/leave-requests/${id}/reject`,
        { rejectionReason: reason }
      );

      setRequest(response.data);
      setRejecting(false);
      setRejectionReason("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Leave request could not be rejected."
      );
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="leave-details-page">
        <h2>Loading leave request...</h2>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="leave-details-page">
        <h2>Leave request not found.</h2>
        {error && <p className="leave-details-error">{error}</p>}
        <button
          className="leave-details-back"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} /> Back
        </button>
      </div>
    );
  }

  const days = calculateDays(request.startDate, request.endDate);

  return (
    <div className="leave-details-page">
      <div className="leave-details-header">
        <div>
          <button
            className="leave-details-back"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} /> Back
          </button>
          <h1>Leave Request Details</h1>
          <p>Request #{request.id}</p>
        </div>

        {canManage && request.status === "PENDING" && (
          <button
            className="leave-details-edit"
            onClick={() =>
              navigate(`/admin/leave-requests/${request.id}/edit`)
            }
          >
            <Pencil size={16} /> Edit Request
          </button>
        )}
      </div>

      {error && <p className="leave-details-error">{error}</p>}

      <div className="leave-details-card">
        <div className="leave-details-card-header">
          <div>
            <span className="leave-details-eyebrow">EMPLOYEE</span>
            <h2>{request.employeeName || "—"}</h2>
            <p>{request.employeeNumber || "—"}</p>
          </div>

          <span
            className={`leave-details-status ${(request.status || "unknown").toLowerCase()}`}
          >
            {request.status}
          </span>
        </div>

        <div className="leave-details-grid">
          <div>
            <span>Employee ID</span>
            <strong>{request.employeeId ?? "—"}</strong>
          </div>
          <div>
            <span>Leave Type</span>
            <strong>
              {leaveTypeLabels[request.leaveType] || request.leaveType}
            </strong>
          </div>
          <div>
            <span>Start Date</span>
            <strong>{formatDate(request.startDate)}</strong>
          </div>
          <div>
            <span>End Date</span>
            <strong>{formatDate(request.endDate)}</strong>
          </div>
          <div>
            <span>Duration</span>
            <strong>{days} days</strong>
          </div>
          <div>
            <span>Created At</span>
            <strong>{formatDate(request.createdAt?.slice(0, 10))}</strong>
          </div>
          <div>
            <span>Reviewed At</span>
            <strong>
              {request.reviewedAt
                ? new Date(request.reviewedAt).toLocaleString("en-US")
                : "—"}
            </strong>
          </div>
        </div>

        <div className="leave-details-reason">
          <span>Reason</span>
          <p>{request.reason || "No reason provided."}</p>
        </div>

        {request.status === "REJECTED" && request.rejectionReason && (
          <div className="leave-details-reason">
            <span>Rejection Reason</span>
            <p>{request.rejectionReason}</p>
          </div>
        )}

        {canReview && request.status === "PENDING" && (
          <div className="leave-details-actions">
            {!rejecting ? (
              <>
                <button
                  className="leave-details-reject"
                  onClick={() => setRejecting(true)}
                  disabled={processing}
                >
                  <X size={17} /> Reject
                </button>

                <button
                  className="leave-details-approve"
                  onClick={handleApprove}
                  disabled={processing}
                >
                  <Check size={17} />
                  {processing ? "Processing..." : "Approve"}
                </button>
              </>
            ) : (
              <div className="leave-details-rejection-form">
                <label htmlFor="rejectionReason">Rejection Reason</label>
                <textarea
                  id="rejectionReason"
                  rows="3"
                  maxLength={500}
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Enter the reason for rejection..."
                />

                <small>{rejectionReason.length}/500</small>

                <div>
                  <button
                    type="button"
                    className="leave-details-cancel"
                    onClick={() => {
                      setRejecting(false);
                      setRejectionReason("");
                      setError("");
                    }}
                    disabled={processing}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="leave-details-reject"
                    onClick={handleReject}
                    disabled={processing || !rejectionReason.trim()}
                  >
                    {processing ? "Processing..." : "Confirm Rejection"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default LeaveDetails;
