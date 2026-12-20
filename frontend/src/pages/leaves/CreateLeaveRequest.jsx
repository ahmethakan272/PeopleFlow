
import "./CreateLeaveRequest.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function CreateLeaveRequest() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-leave-main">
        <Topbar
          title="Create Leave Request"
          subtitle="Submit a new employee leave application"
        />

        <div className="create-leave-content">
          <div className="create-leave-top-actions">
            <div className="create-leave-breadcrumb">
              <span>Leave Management</span>
              <span>/</span>
              <strong>New Leave Request</strong>
            </div>

            <Link to="/leaves" className="create-leave-back-button">
              <ArrowLeft size={16} />
              Back to Leave Requests
            </Link>
          </div>

          <div className="create-leave-heading">
            <h1>New Leave Request</h1>
            <p>
              Fill in the details below to submit a leave application.
            </p>
          </div>

          <form className="create-leave-form">
            <section className="create-leave-section">
              <div className="create-leave-section-heading">
                <h2>Employee Information</h2>
                <p>Select the employee submitting this leave request.</p>
              </div>

              <div className="create-leave-grid">
                <div className="create-leave-field full-width">
                  <label>Employee *</label>
                  <select defaultValue="john">
                    <option value="john">John Anderson</option>
                    <option value="sarah">Sarah Williams</option>
                    <option value="michael">Michael Brown</option>
                    <option value="emily">Emily Davis</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="create-leave-section">
              <div className="create-leave-section-heading">
                <h2>Leave Details</h2>
                <p>
                  Provide the type, dates, and reason for your leave.
                </p>
              </div>

              <div className="create-leave-grid">
                <div className="create-leave-field">
                  <label>Leave Type *</label>
                  <select defaultValue="">
                    <option value="" disabled>Select leave type</option>
                    <option value="annual">Annual Leave</option>
                    <option value="sick">Sick Leave</option>
                    <option value="personal">Personal Leave</option>
                    <option value="unpaid">Unpaid Leave</option>
                    <option value="maternity">Maternity Leave</option>
                    <option value="paternity">Paternity Leave</option>
                  </select>
                </div>

                <div className="create-leave-field">
                  <label>Duration</label>
                  <select defaultValue="full">
                    <option value="full">Full Day</option>
                    <option value="morning">Half Day - Morning</option>
                    <option value="afternoon">Half Day - Afternoon</option>
                  </select>
                </div>

                <div className="create-leave-field">
                  <label>Start Date *</label>
                  <input type="date" />
                </div>

                <div className="create-leave-field">
                  <label>End Date *</label>
                  <input type="date" />
                </div>

                <div className="create-leave-field full-width">
                  <label>Reason for Leave *</label>
                  <textarea
                    rows="5"
                    placeholder="Explain the reason for your leave request..."
                  />
                </div>

                <div className="create-leave-field full-width">
                  <label>Additional Notes</label>
                  <textarea
                    rows="3"
                    placeholder="Add any additional information (optional)..."
                  />
                </div>
              </div>
            </section>

            <div className="create-leave-info">
              <strong>Important:</strong>
              <p>
                Your leave request will be submitted for manager approval.
                You will be notified once a decision has been made.
              </p>
            </div>

            <div className="create-leave-actions">
              <Link to="/leaves" className="create-leave-cancel">
                Cancel
              </Link>

              <button
                type="submit"
                className="create-leave-submit"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreateLeaveRequest;
