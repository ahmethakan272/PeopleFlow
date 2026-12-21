
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./LeaveRequestDetails.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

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

const statusLabels = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

function formatDate(date) {
  if (!date) return "-";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US");
}

function formatDateTime(date) {
  if (!date) return "-";
  return new Date(date).toLocaleString("en-US");
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  return Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

function MyLeaveDetails() {
  const { id } = useParams();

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
        setError(
          err.response?.data?.message ||
            "Unable to load leave request details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const requestNumber = request
    ? `LR-${String(request.id).padStart(4, "0")}`
    : "";

  const totalDays = request
    ? calculateDays(request.startDate, request.endDate)
    : 0;

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="leave-details-main">
          <Topbar
            title="My Leave Details"
            subtitle="View your leave application details"
          />
          <div className="leave-details-content">
            <p>Loading leave request...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="leave-details-main">
          <Topbar
            title="My Leave Details"
            subtitle="View your leave application details"
          />
          <div className="leave-details-content">
            <p>{error || "Leave request not found."}</p>
            <Link to="/my-leaves">Back to My Leave Requests</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="leave-details-main">
        <Topbar
          title="My Leave Details"
          subtitle="View your leave application details"
        />

        <div className="leave-details-content">
          <div className="leave-details-top-actions">
            <div className="leave-details-breadcrumb">
              <Link to="/my-leaves">My Leave Requests</Link>
              <span>/</span>
              <strong>{requestNumber}</strong>
            </div>

            <Link
              to="/my-leaves"
              className="leave-details-back-button"
            >
              <ArrowLeft size={16} />
              Back to My Leave Requests
            </Link>
          </div>

          <div className="leave-details-heading">
            <div>
              <h1>My Leave Details</h1>
              <p>Complete information about your leave application.</p>
            </div>

            <span
              className={`leave-details-status ${request.status?.toLowerCase()}`}
            >
              {statusLabels[request.status] || request.status}
            </span>
          </div>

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
          </section>
        </div>
      </main>
    </div>
  );
}

export default MyLeaveDetails;
