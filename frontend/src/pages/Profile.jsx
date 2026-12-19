
import "../styles/Profile.css";

function Profile() {
  return (
    <div className="profile-page-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <span>PeopleFlow</span>
        </div>

        <div className="sidebar-section-title">MAIN MENU</div>
        <nav className="sidebar-menu">
          <a href="#" className="sidebar-link">▦ Dashboard</a>
          <a href="#" className="sidebar-link">♙ Employees</a>
          <a href="#" className="sidebar-link">▤ Departments</a>
          <a href="#" className="sidebar-link">◷ Leave Management</a>
          <a href="#" className="sidebar-link">＄ Payroll</a>
          <a href="#" className="sidebar-link">☆ Performance</a>
          <a href="#" className="sidebar-link">♧ User Management</a>
          <a href="#" className="sidebar-link">▥ Reports</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#" className="sidebar-link">⚙ Settings</a>
          <a href="#" className="sidebar-link">↪ Logout</a>
        </div>
      </aside>

      <main className="profile-page-main">
        <header className="topbar">
          <div>
            <h2>My Profile</h2>
            <p>View and manage your personal information</p>
          </div>
          <div className="topbar-profile">
            <div className="profile-avatar">JA</div>
            <span>John Anderson</span>
          </div>
        </header>

        <div className="profile-page-content">
          <div className="profile-breadcrumb">My Profile</div>

          <div className="profile-page-heading">
            <div>
              <h1>My Profile</h1>
              <p>Manage your personal and employment information</p>
            </div>
            <button className="profile-edit-btn">
              ✎ Edit Profile
            </button>
          </div>

          <section className="profile-overview-card">
            <div className="profile-large-avatar">JA</div>
            <div className="profile-overview-info">
              <h2>John Anderson</h2>
              <p>Senior Software Engineer</p>
              <span>Engineering Department</span>
            </div>
            <div className="profile-status">Active</div>
          </section>

          <div className="profile-info-grid">
            <section className="profile-info-card">
              <div className="profile-card-heading">
                <h3>Personal Information</h3>
              </div>

              <div className="profile-detail-list">
                <div className="profile-detail-item">
                  <span>First Name</span>
                  <strong>John</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Last Name</span>
                  <strong>Anderson</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Date of Birth</span>
                  <strong>15 March 1992</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Gender</span>
                  <strong>Male</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Nationality</span>
                  <strong>American</strong>
                </div>
              </div>
            </section>

            <section className="profile-info-card">
              <div className="profile-card-heading">
                <h3>Contact Information</h3>
              </div>

              <div className="profile-detail-list">
                <div className="profile-detail-item">
                  <span>Email Address</span>
                  <strong>john.anderson@example.com</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Phone Number</span>
                  <strong>+1 555 123 4567</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Address</span>
                  <strong>New York, United States</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Emergency Contact</span>
                  <strong>Mary Anderson</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Emergency Phone</span>
                  <strong>+1 555 987 6543</strong>
                </div>
              </div>
            </section>

            <section className="profile-info-card">
              <div className="profile-card-heading">
                <h3>Employment Information</h3>
              </div>

              <div className="profile-detail-list">
                <div className="profile-detail-item">
                  <span>Employee ID</span>
                  <strong>EMP-2026-001</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Department</span>
                  <strong>Engineering</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Position</span>
                  <strong>Senior Software Engineer</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Hire Date</span>
                  <strong>10 January 2022</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Employment Type</span>
                  <strong>Full Time</strong>
                </div>
              </div>
            </section>

            <section className="profile-info-card">
              <div className="profile-card-heading">
                <h3>Account Information</h3>
              </div>

              <div className="profile-detail-list">
                <div className="profile-detail-item">
                  <span>Username</span>
                  <strong>john.anderson</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Account Role</span>
                  <strong>EMPLOYEE</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Account Status</span>
                  <strong className="profile-active-text">Active</strong>
                </div>
                <div className="profile-detail-item">
                  <span>Last Login</span>
                  <strong>19 December 2026</strong>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
