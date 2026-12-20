
import "./DepartmentDetails.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  ArrowLeft,
  Building2,
  Download,
  Users,
  UserRound,
  Wallet,
  CalendarDays,
  Pencil,
  ArrowRight,
} from "lucide-react";

function DepartmentDetails() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Department Details"
          subtitle="View department information and employees."
        />

        <section className="dashboard-content">
          <div className="department-details-top-actions">
            <div className="department-details-breadcrumb">
              <Link to="/departments">Departments</Link>
              <span>/</span>
              <strong>Engineering</strong>
            </div>

            <Link
              to="/departments"
              className="department-details-back-button"
            >
              <ArrowLeft size={16} />
              Back to Departments
            </Link>
          </div>

          <div className="department-profile-card">
            <div className="department-profile-main">
              <div className="department-profile-icon">
                <Building2 size={26} />
              </div>
              <div>
                <h2>Engineering</h2>
                <p>DEP001 · Technology and Software Development</p>
                <span className="department-detail-status">
                  Active Department
                </span>
              </div>
            </div>

            <div className="department-profile-actions">
              <button className="department-detail-secondary">
                <Download size={16} />
                Export
              </button>

              <Link
                to="/departments/1/edit"
                className="department-detail-primary"
              >
                <Pencil size={16} />
                Edit Department
              </Link>
            </div>
          </div>

          <div className="department-detail-stats">
            <div className="department-detail-stat">
              <div className="department-detail-stat-icon blue">
                <Users size={20} />
              </div>
              <span>Total Employees</span>
              <h3>65</h3>
              <p>Currently assigned</p>
            </div>

            <div className="department-detail-stat">
              <div className="department-detail-stat-icon purple">
                <UserRound size={20} />
              </div>
              <span>Department Manager</span>
              <h3>Michael Scott</h3>
              <p>Department Head</p>
            </div>

            <div className="department-detail-stat">
              <div className="department-detail-stat-icon green">
                <Wallet size={20} />
              </div>
              <span>Annual Budget</span>
              <h3>$450,000</h3>
              <p>Allocated budget</p>
            </div>

            <div className="department-detail-stat">
              <div className="department-detail-stat-icon orange">
                <CalendarDays size={20} />
              </div>
              <span>Established Date</span>
              <h3>15 Jan 2018</h3>
              <p>Department creation</p>
            </div>
          </div>

          <div className="department-details-grid">
            <div className="department-detail-panel">
              <div className="department-detail-panel-heading">
                <h3>Department Information</h3>
              </div>

              <div className="department-information-list">
                <div>
                  <span>Department Name</span>
                  <strong>Engineering</strong>
                </div>
                <div>
                  <span>Department Code</span>
                  <strong>DEP001</strong>
                </div>
                <div>
                  <span>Department Manager</span>
                  <strong>Michael Scott</strong>
                </div>
                <div>
                  <span>Annual Budget</span>
                  <strong>$450,000</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong className="department-active-text">
                    Active
                  </strong>
                </div>
              </div>
            </div>

            <div className="department-detail-panel">
              <div className="department-detail-panel-heading">
                <h3>Department Description</h3>
              </div>

              <p className="department-description">
                The Engineering department is responsible for designing,
                developing, maintaining and improving the company's software
                systems and technology infrastructure. The team focuses on
                delivering reliable and scalable solutions.
              </p>

              <div className="department-manager-card">
                <div className="department-manager-avatar">MS</div>
                <div>
                  <span>Department Manager</span>
                  <strong>Michael Scott</strong>
                  <p>Engineering Manager</p>
                </div>
              </div>
            </div>
          </div>

          <div className="department-employees-panel">
            <div className="department-detail-panel-heading">
              <div>
                <h3>Department Employees</h3>
                <p>
                  Employees currently assigned to Engineering.
                </p>
              </div>

              <Link
                to="/employees"
                className="department-view-all"
              >
                View All
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="department-employees-list">
              <div className="department-employee-row">
                <div className="department-employee-avatar blue">JA</div>
                <div className="department-employee-info">
                  <strong>John Anderson</strong>
                  <span>Software Engineer</span>
                </div>
                <span className="department-employee-email">
                  john.anderson@company.com
                </span>
                <span className="department-employee-status">Active</span>
              </div>

              <div className="department-employee-row">
                <div className="department-employee-avatar purple">EW</div>
                <div className="department-employee-info">
                  <strong>Emma Wilson</strong>
                  <span>Frontend Developer</span>
                </div>
                <span className="department-employee-email">
                  emma.wilson@company.com
                </span>
                <span className="department-employee-status">Active</span>
              </div>

              <div className="department-employee-row">
                <div className="department-employee-avatar orange">DL</div>
                <div className="department-employee-info">
                  <strong>Daniel Lee</strong>
                  <span>Backend Developer</span>
                </div>
                <span className="department-employee-email">
                  daniel.lee@company.com
                </span>
                <span className="department-employee-status">Active</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DepartmentDetails;
