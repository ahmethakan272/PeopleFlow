
import "../styles/DepartmentDetails.css";

function DepartmentDetails() {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">P</div>
          <span>PeopleFlow</span>
        </div>

        <div className="sidebar-menu">
          <p className="menu-title">MAIN MENU</p>
          <a href="#" className="menu-item"><span>▦</span> Dashboard</a>
          <a href="#" className="menu-item"><span>♙</span> Employees</a>
          <a href="#" className="menu-item active"><span>▤</span> Departments</a>
          <a href="#" className="menu-item"><span>◷</span> Leave Management</a>
          <a href="#" className="menu-item"><span>＄</span> Payroll</a>
          <a href="#" className="menu-item"><span>☆</span> Performance</a>

          <p className="menu-title management-title">MANAGEMENT</p>
          <a href="#" className="menu-item"><span>♧</span> Users</a>
          <a href="#" className="menu-item"><span>▥</span> Reports</a>
          <a href="#" className="menu-item"><span>⚙</span> Settings</a>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">AD</div>
            <div>
              <h4>Admin User</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <h2>Department Details</h2>
            <p>View department information and employees.</p>
          </div>

          <div className="topbar-actions">
            <button className="notification-button">♧</button>
            <div className="topbar-profile">
              <div className="user-avatar">AD</div>
              <span>Admin User</span>
            </div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="department-details-breadcrumb">
            <span>Departments</span>
            <span>/</span>
            <strong>Engineering</strong>
          </div>

          <div className="department-profile-card">
            <div className="department-profile-main">
              <div className="department-profile-icon">▤</div>
              <div>
                <h2>Engineering</h2>
                <p>DEP001 · Technology and Software Development</p>
                <span className="department-detail-status">Active Department</span>
              </div>
            </div>

            <div className="department-profile-actions">
              <button className="department-detail-secondary">Export</button>
              <button className="department-detail-primary">Edit Department</button>
            </div>
          </div>

          <div className="department-detail-stats">
            <div className="department-detail-stat">
              <span>Total Employees</span>
              <h3>65</h3>
              <p>Currently assigned</p>
            </div>

            <div className="department-detail-stat">
              <span>Department Manager</span>
              <h3>Michael Scott</h3>
              <p>Department Head</p>
            </div>

            <div className="department-detail-stat">
              <span>Annual Budget</span>
              <h3>$450,000</h3>
              <p>Allocated budget</p>
            </div>

            <div className="department-detail-stat">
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
                  <strong className="department-active-text">Active</strong>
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
                <p>Employees currently assigned to Engineering.</p>
              </div>
              <button className="department-view-all">View All</button>
            </div>

            <div className="department-employees-list">
              <div className="department-employee-row">
                <div className="department-employee-avatar blue">JA</div>
                <div className="department-employee-info">
                  <strong>John Anderson</strong>
                  <span>Software Engineer</span>
                </div>
                <span className="department-employee-email">john.anderson@company.com</span>
                <span className="department-employee-status">Active</span>
              </div>

              <div className="department-employee-row">
                <div className="department-employee-avatar purple">EW</div>
                <div className="department-employee-info">
                  <strong>Emma Wilson</strong>
                  <span>Frontend Developer</span>
                </div>
                <span className="department-employee-email">emma.wilson@company.com</span>
                <span className="department-employee-status">Active</span>
              </div>

              <div className="department-employee-row">
                <div className="department-employee-avatar orange">DL</div>
                <div className="department-employee-info">
                  <strong>Daniel Lee</strong>
                  <span>Backend Developer</span>
                </div>
                <span className="department-employee-email">daniel.lee@company.com</span>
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
