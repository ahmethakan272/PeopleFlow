
import { useState } from "react";
import { Link } from "react-router-dom";
import "./LeaveRequestDetails.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function LeaveRequestDetails() {
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert("Please enter a rejection reason.");
      return;
    }

    alert("Rejection reason saved in the design preview.");
    setShowRejectForm(false);
    setRejectReason("");
  };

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
              <Link to="/leaves">Leave Requests</Link>
              <span>/</span>
              <strong>LR-1001</strong>
            </div>

            <Link to="/leaves" className="leave-details-back-button">
              <ArrowLeft size={16} />
              Back to Leave Requests
            </Link>
          </div>

          <div className="leave-details-heading">
            <div>
              <h1>Leave Request Details</h1>
              <p>Complete information about this leave application.</p>
            </div>
            <span className="leave-details-status pending">
              Pending Approval
            </span>
          </div>

          <section className="leave-employee-profile">
            <div className="leave-profile-avatar">SW</div>
            <div className="leave-profile-info">
              <h2>Sarah Williams</h2>
              <p>Human Resources · HR Specialist</p>
              <span>Employee ID: EMP-1024</span>
            </div>
            <Link to="/employees/1" className="leave-profile-button">
              View Employee
            </Link>
          </section>

          <div className="leave-details-stats">
            <div className="leave-detail-stat">
              <span>Request ID</span>
              <strong>LR-1001</strong>
            </div>
            <div className="leave-detail-stat">
              <span>Leave Duration</span>
              <strong>5 Days</strong>
            </div>
            <div className="leave-detail-stat">
              <span>Submitted On</span>
              <strong>Dec 10, 2026</strong>
            </div>
            <div className="leave-detail-stat">
              <span>Leave Type</span>
              <strong>Annual Leave</strong>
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
                  <strong>Annual Leave</strong>
                </div>
                <div>
                  <span>Start Date</span>
                  <strong>December 22, 2026</strong>
                </div>
                <div>
                  <span>End Date</span>
                  <strong>December 26, 2026</strong>
                </div>
                <div>
                  <span>Total Days</span>
                  <strong>5 Days</strong>
                </div>
                <div>
                  <span>Duration</span>
                  <strong>Full Day</strong>
                </div>
                <div>
                  <span>Current Status</span>
                  <strong className="leave-pending-text">Pending</strong>
                </div>
              </div>
            </section>

            <section className="leave-detail-panel">
              <div className="leave-detail-panel-heading">
                <h2>Request Reason</h2>
              </div>
              <div className="leave-reason-content">
                <p>
                  I would like to request annual leave to spend time with my
                  family during the holiday period. All my current tasks will
                  be completed before my leave begins.
                </p>
              </div>

              <div className="leave-additional-notes">
                <h3>Additional Notes</h3>
                <p>
                  I have coordinated with my team to ensure that all
                  responsibilities are covered during my absence.
                </p>
              </div>
            </section>
          </div>

          <section className="leave-approval-panel">
            <div className="leave-detail-panel-heading">
              <h2>Approval Information</h2>
              <span>Awaiting review</span>
            </div>

            <div className="leave-approval-information">
              <div>
                <span>Assigned Manager</span>
                <strong>Robert Johnson</strong>
              </div>
              <div>
                <span>Decision Date</span>
                <strong>Not decided yet</strong>
              </div>
              <div>
                <span>Manager Comments</span>
                <strong>No comments available</strong>
              </div>
            </div>

            {showRejectForm && (
              <div className="leave-reject-form">
                <label htmlFor="rejectReason">Rejection Reason</label>
                <textarea
                  id="rejectReason"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Explain why this leave request is being rejected..."
                  rows={4}
                />

                <div className="leave-reject-form-actions">
                  <button
                    className="leave-cancel-button"
                    onClick={() => setShowRejectForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="leave-confirm-reject-button"
                    onClick={handleReject}
                  >
                    Confirm Rejection
                  </button>
                </div>
              </div>
            )}

            <div className="leave-details-actions">
              <button
                className="leave-reject-button"
                onClick={() => setShowRejectForm(true)}
              >
                Reject Request
              </button>
              <button className="leave-approve-button">
                Approve Request
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default LeaveRequestDetails;
