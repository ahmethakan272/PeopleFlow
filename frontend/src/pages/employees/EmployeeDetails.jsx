
import "./EmployeeDetails.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function EmployeeDetails() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Employee Details"
          subtitle="View employee profile and employment information."
        />

        <section className="dashboard-content">
          <div className="details-top-actions">
            <div className="details-breadcrumb">
              <Link to="/employees">Employees</Link>
              <span>/</span>
              <strong>John Anderson</strong>
            </div>

            <Link
              to="/employees"
              className="back-employees-button"
            >
              <ArrowLeft size={16} />
              Back to Employees
            </Link>
          </div>

          <div className="employee-profile-card">
            <div className="employee-profile-main">
              <div className="employee-profile-avatar">JA</div>
              <div>
                <h2>John Anderson</h2>
                <p>Software Engineer · Engineering</p>
                <span className="employee-detail-status">
                  Active Employee
                </span>
              </div>
            </div>

            <div className="employee-profile-actions">
              <a
                href="mailto:john.anderson@company.com"
                className="detail-secondary-button"
              >
                Send Email
              </a>

              <Link
                to="/employees/1/edit"
                className="detail-primary-button"
              >
                Edit Employee
              </Link>
            </div>
          </div>

          <div className="employee-detail-stats">
            <div className="detail-stat-card">
              <span>Employee ID</span>
              <h3>EMP001</h3>
            </div>
            <div className="detail-stat-card">
              <span>Department</span>
              <h3>Engineering</h3>
            </div>
            <div className="detail-stat-card">
              <span>Hire Date</span>
              <h3>15 Mar 2022</h3>
            </div>
            <div className="detail-stat-card">
              <span>Employment Type</span>
              <h3>Full Time</h3>
            </div>
          </div>

          <div className="employee-details-grid">
            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Personal Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Full Name</span>
                  <strong>John Anderson</strong>
                </div>
                <div>
                  <span>Date of Birth</span>
                  <strong>12 August 1995</strong>
                </div>
                <div>
                  <span>Gender</span>
                  <strong>Male</strong>
                </div>
                <div>
                  <span>Nationality</span>
                  <strong>American</strong>
                </div>
              </div>
            </div>

            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Contact Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Email Address</span>
                  <strong>john.anderson@company.com</strong>
                </div>
                <div>
                  <span>Phone Number</span>
                  <strong>+1 555 123 4567</strong>
                </div>
                <div>
                  <span>Address</span>
                  <strong>New York, USA</strong>
                </div>
              </div>
            </div>

            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Employment Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Position</span>
                  <strong>Software Engineer</strong>
                </div>
                <div>
                  <span>Department</span>
                  <strong>Engineering</strong>
                </div>
                <div>
                  <span>Monthly Salary</span>
                  <strong>$5,500</strong>
                </div>
                <div>
                  <span>Employment Status</span>
                  <strong className="detail-active-text">Active</strong>
                </div>
              </div>
            </div>

            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Recent Activity</h3>
              </div>

              <div className="employee-activity-list">
                <div className="employee-activity-item">
                  <span className="activity-dot activity-blue"></span>
                  <div>
                    <strong>Performance evaluation completed</strong>
                    <p>15 November 2026</p>
                  </div>
                </div>

                <div className="employee-activity-item">
                  <span className="activity-dot activity-green"></span>
                  <div>
                    <strong>Annual leave approved</strong>
                    <p>02 October 2026</p>
                  </div>
                </div>

                <div className="employee-activity-item">
                  <span className="activity-dot activity-orange"></span>
                  <div>
                    <strong>Employee profile updated</strong>
                    <p>18 September 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default EmployeeDetails;
