
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./LeaveRequestDetails.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft, Trash2 } from "lucide-react";
import api from "../../api/axios";

const leaveTypeLabels = {
  ANNUAL: "Yıllık İzin",
  SICK: "Hastalık İzni",
  MATERNITY: "Doğum İzni",
  PATERNITY: "Babalık İzni",
  UNPAID: "Ücretsiz İzin",
  MARRIAGE: "Evlilik İzni",
  BEREAVEMENT: "Ölüm İzni",
  OTHER: "Diğer",
};

const statusLabels = {
  PENDING: "Beklemede",
  APPROVED: "Onaylandı",
  REJECTED: "Reddedildi",
  CANCELLED: "İptal Edildi",
};

function formatDate(date) {
  if (!date) return "-";
  return new Date(`${date}T00:00:00`).toLocaleDateString("tr-TR");
}

function formatDateTime(date) {
  if (!date) return "-";
  return new Date(date).toLocaleString("tr-TR");
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  return Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

function LeaveRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const storedRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  const roles = Array.isArray(storedRoles) ? storedRoles : [storedRoles];

  const backPath = roles.includes("MANAGER")
    ? "/manager/leave-approval"
    : "/leaves";

  const canDelete =
    roles.includes("ADMIN") || roles.includes("HR");

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const fetchRequest = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/leave-requests/${id}`);
      setRequest(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "İzin talebi bilgileri yüklenemedi."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, [id]);

  const handleApprove = async () => {
    const confirmed = window.confirm(
      "Bu izin talebini onaylamak istediğinize emin misiniz?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");

      await api.patch(`/leave-requests/${id}/approve`);

      alert("İzin talebi başarıyla onaylandı.");
      await fetchRequest();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "İzin talebi onaylanamadı."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      setError("Lütfen reddetme gerekçesini girin.");
      return;
    }

    try {
      setActionLoading(true);
      setError("");

      await api.patch(`/leave-requests/${id}/reject`, {
        rejectionReason: rejectReason.trim(),
      });

      alert("İzin talebi reddedildi.");
      setShowRejectForm(false);
      setRejectReason("");
      await fetchRequest();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "İzin talebi reddedilemedi."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Bu izin talebini silmek istediğinize emin misiniz?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");

      await api.delete(`/leave-requests/${id}`);

      alert("İzin talebi silindi.");
      navigate(backPath);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "İzin talebi silinemedi."
      );
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="leave-details-main">
          <Topbar
            title="Leave Request Details"
            subtitle="Review employee leave application"
          />
          <div className="leave-details-content">
            <p>Loading leave request...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error && !request) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="leave-details-main">
          <Topbar
            title="Leave Request Details"
            subtitle="Review employee leave application"
          />
          <div className="leave-details-content">
            <p>{error}</p>
            <Link to={backPath}>Back to Leave Requests</Link>
          </div>
        </main>
      </div>
    );
  }

  if (!request) return null;

  const isPending = request.status === "PENDING";
  const totalDays = calculateDays(
    request.startDate,
    request.endDate
  );

  const employeeInitials = (request.employeeName || "Çalışan")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const requestNumber = `LR-${String(request.id).padStart(4, "0")}`;

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="leave-details-main">
        <Topbar
          title="Leave Request Details"
          subtitle="Review employee leave application"
        />

        <div className="leave-details-content">
          <div className="leave-details-top-actions">
            <div className="leave-details-breadcrumb">
              <Link to={backPath}>Leave Requests</Link>
              <span>/</span>
              <strong>{requestNumber}</strong>
            </div>

            <Link to={backPath} className="leave-details-back-button">
              <ArrowLeft size={16} />
              Back to Leave Requests
            </Link>
          </div>

          <div className="leave-details-heading">
            <div>
              <h1>Leave Request Details</h1>
              <p>Complete information about this leave application.</p>
            </div>

            <span
              className={`leave-details-status ${request.status?.toLowerCase()}`}
            >
              {statusLabels[request.status] || request.status}
            </span>
          </div>

          <section className="leave-employee-profile">
            <div className="leave-profile-avatar">
              {employeeInitials}
            </div>

            <div className="leave-profile-info">
              <h2>{request.employeeName || "Unknown Employee"}</h2>
              <p>{request.employeeNumber || "-"}</p>
              <span>Employee ID: {request.employeeId}</span>
            </div>

            {request.employeeId && (
              <Link
                to={`/employees/${request.employeeId}`}
                className="leave-profile-button"
              >
                View Employee
              </Link>
            )}
          </section>

          <div className="leave-details-stats">
            <div className="leave-detail-stat">
              <span>Request ID</span>
              <strong>{requestNumber}</strong>
            </div>

            <div className="leave-detail-stat">
              <span>Leave Duration</span>
              <strong>{totalDays} Days</strong>
            </div>

            <div className="leave-detail-stat">
              <span>Submitted On</span>
              <strong>{formatDateTime(request.createdAt)}</strong>
            </div>

            <div className="leave-detail-stat">
              <span>Leave Type</span>
              <strong>
                {leaveTypeLabels[request.leaveType] || request.leaveType}
              </strong>
            </div>
          </div>

          <div className="leave-details-grid">
            <section className="leave-detail-panel">
              <div className="leave-detail-panel-heading">
                <h2>Leave Information</h2>
              </div>

              <div className="leave-information-list">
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
                  <span>Total Days</span>
                  <strong>{totalDays} Days</strong>
                </div>

                <div>
                  <span>Current Status</span>
                  <strong className="leave-pending-text">
                    {statusLabels[request.status] || request.status}
                  </strong>
                </div>

                <div>
                  <span>Last Updated</span>
                  <strong>{formatDateTime(request.updatedAt)}</strong>
                </div>
              </div>
            </section>

            <section className="leave-detail-panel">
              <div className="leave-detail-panel-heading">
                <h2>Request Reason</h2>
              </div>

              <div className="leave-reason-content">
                <p>{request.reason || "No reason provided."}</p>
              </div>

              {request.rejectionReason && (
                <div className="leave-additional-notes">
                  <h3>Rejection Reason</h3>
                  <p>{request.rejectionReason}</p>
                </div>
              )}
            </section>
          </div>

          <section className="leave-approval-panel">
            <div className="leave-detail-panel-heading">
              <h2>Approval Information</h2>
              <span>
                {request.reviewedAt
                  ? "Review completed"
                  : "Awaiting review"}
              </span>
            </div>

            <div className="leave-approval-information">
              <div>
                <span>Decision Date</span>
                <strong>{formatDateTime(request.reviewedAt)}</strong>
              </div>

              <div>
                <span>Decision Status</span>
                <strong>
                  {statusLabels[request.status] || request.status}
                </strong>
              </div>
            </div>

            {showRejectForm && isPending && (
              <div className="leave-reject-form">
                <label htmlFor="rejectReason">
                  Rejection Reason *
                </label>

                <textarea
                  id="rejectReason"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Explain why this leave request is being rejected..."
                  rows={4}
                  maxLength={500}
                />

                <div className="leave-reject-form-actions">
                  <button
                    type="button"
                    className="leave-cancel-button"
                    onClick={() => {
                      setShowRejectForm(false);
                      setRejectReason("");
                    }}
                    disabled={actionLoading}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="leave-confirm-reject-button"
                    onClick={handleReject}
                    disabled={actionLoading}
                  >
                    {actionLoading ? "Processing..." : "Confirm Rejection"}
                  </button>
                </div>
              </div>
            )}

            {isPending && (
              <div className="leave-details-actions">
                <button
                  type="button"
                  className="leave-reject-button"
                  onClick={() => setShowRejectForm(true)}
                  disabled={actionLoading}
                >
                  Reject Request
                </button>

                <button
                  type="button"
                  className="leave-approve-button"
                  onClick={handleApprove}
                  disabled={actionLoading}
                >
                  {actionLoading ? "Processing..." : "Approve Request"}
                </button>
              </div>
            )}
          </section>

          {error && (
            <div className="create-leave-info">
              <strong>Error:</strong>
              <p>{error}</p>
            </div>
          )}

          {canDelete && (
            <div className="leave-details-bottom-actions">
              <button
                type="button"
                className="leave-delete-button"
                onClick={handleDelete}
                disabled={actionLoading}
              >
                <Trash2 size={16} />
                Delete Leave Request
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default LeaveRequestDetails;
