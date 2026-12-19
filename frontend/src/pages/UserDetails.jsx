
import "../styles/UserDetails.css";

function UserDetails() {
  return (
    <div className="user-details-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">PeopleFlow</div>
        <nav className="sidebar-menu">
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#">Leave Management</a>
          <a href="#">Payroll</a>
          <a href="#">Performance</a>
          <a className="active" href="#">User Management</a>
          <a href="#">Reports</a>
        </nav>
        <div className="sidebar-bottom">
          <a href="#">Settings</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      <main className="user-details-main">
        <header className="user-details-topbar">
          <span>Administration / Users / User Details</span>
          <div>Admin User</div>
        </header>

        <section className="user-details-content">
          <div className="user-details-heading">
            <div>
              <h1>User Details</h1>
              <p>View account information and access permissions.</p>
            </div>
            <button className="user-edit-button">Edit User</button>
          </div>

          <div className="user-profile-card">
            <div className="user-profile-avatar">J</div>
            <div className="user-profile-info">
              <h2>John Anderson</h2>
              <p>john@peopleflow.com</p>
              <div className="user-profile-tags">
                <span className="detail-role employee">EMPLOYEE</span>
                <span className="detail-status active">Active Account</span>
              </div>
            </div>
            <div className="user-profile-id">
              <span>User ID</span>
              <strong>USR-001</strong>
            </div>
          </div>

          <div className="user-details-grid">
            <div className="user-detail-panel">
              <h3>Account Information</h3>
              <div className="user-detail-row">
                <span>Full Name</span>
                <strong>John Anderson</strong>
              </div>
              <div className="user-detail-row">
                <span>Email Address</span>
                <strong>john@peopleflow.com</strong>
              </div>
              <div className="user-detail-row">
                <span>Username</span>
                <strong>john.anderson</strong>
              </div>
              <div className="user-detail-row">
                <span>Phone Number</span>
                <strong>+1 555 123 4567</strong>
              </div>
              <div className="user-detail-row">
                <span>Created Date</span>
                <strong>January 12, 2026</strong>
              </div>
              <div className="user-detail-row">
                <span>Last Login</span>
                <strong>December 17, 2026</strong>
              </div>
            </div>

            <div className="user-detail-panel">
              <h3>Role & Permissions</h3>
              <div className="permission-summary">
                <span className="permission-icon">✓</span>
                <div>
                  <strong>Employee Role</strong>
                  <p>Standard employee access permissions.</p>
                </div>
              </div>
              <div className="permission-list">
                <div><span>View own profile</span><strong>Allowed</strong></div>
                <div><span>View own leave requests</span><strong>Allowed</strong></div>
                <div><span>View own payroll</span><strong>Allowed</strong></div>
                <div><span>View own performance</span><strong>Allowed</strong></div>
                <div><span>Manage users</span><strong className="denied">Denied</strong></div>
                <div><span>Manage departments</span><strong className="denied">Denied</strong></div>
              </div>
            </div>

            <div className="user-detail-panel">
              <h3>Account Security</h3>
              <div className="user-detail-row">
                <span>Account Status</span>
                <strong className="security-active">Active</strong>
              </div>
              <div className="user-detail-row">
                <span>Email Verified</span>
                <strong className="security-active">Verified</strong>
              </div>
              <div className="user-detail-row">
                <span>Two-Factor Authentication</span>
                <strong>Disabled</strong>
              </div>
              <div className="user-detail-row">
                <span>Password Last Changed</span>
                <strong>November 20, 2026</strong>
              </div>
            </div>

            <div className="user-detail-panel">
              <h3>Recent Account Activity</h3>
              <div className="account-activity">
                <span className="activity-dot"></span>
                <div>
                  <strong>Successful Login</strong>
                  <p>December 17, 2026 · 09:15 AM</p>
                </div>
              </div>
              <div className="account-activity">
                <span className="activity-dot"></span>
                <div>
                  <strong>Profile Information Updated</strong>
                  <p>December 10, 2026 · 02:30 PM</p>
                </div>
              </div>
              <div className="account-activity">
                <span className="activity-dot"></span>
                <div>
                  <strong>Password Changed</strong>
                  <p>November 20, 2026 · 11:45 AM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="user-details-actions">
            <button className="back-users-button">Back to Users</button>
            <button className="deactivate-user-button">Deactivate Account</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserDetails;
