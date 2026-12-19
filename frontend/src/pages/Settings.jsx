
import "../styles/Settings.css";

function Settings() {
  return (
    <div className="settings-layout">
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
          <a href="#" className="sidebar-link active">⚙ Settings</a>
          <a href="#" className="sidebar-link">↪ Logout</a>
        </div>
      </aside>

      <main className="settings-main">
        <header className="topbar">
          <div>
            <h2>Settings</h2>
            <p>Manage your organization information</p>
          </div>
          <div className="topbar-profile">
            <div className="profile-avatar">AD</div>
            <span>Admin User</span>
          </div>
        </header>

        <div className="settings-content">
          <div className="settings-breadcrumb">Settings</div>

          <div className="settings-heading">
            <div>
              <h1>General Settings</h1>
              <p>Manage your organization details and preferences</p>
            </div>
          </div>

          <section className="settings-panel">
            <div className="settings-panel-heading">
              <h3>General Information</h3>
              <p>Basic application and organization details</p>
            </div>

            <div className="settings-form-grid">
              <div className="settings-field">
                <label>Organization Name</label>
                <input type="text" defaultValue="PeopleFlow Corporation" />
              </div>

              <div className="settings-field">
                <label>Contact Email</label>
                <input type="email" defaultValue="info@peopleflow.com" />
              </div>

              <div className="settings-field">
                <label>Phone Number</label>
                <input type="tel" defaultValue="+1 555 123 4567" />
              </div>

              <div className="settings-field">
                <label>Default Language</label>
                <select defaultValue="English">
                  <option>English</option>
                  <option>Turkish</option>
                  <option>German</option>
                  <option>French</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Time Zone</label>
                <select defaultValue="Europe/Istanbul">
                  <option value="Europe/Istanbul">Europe/Istanbul (UTC+3)</option>
                  <option value="Europe/London">Europe/London</option>
                  <option value="America/New_York">America/New_York</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Date Format</label>
                <select defaultValue="DD/MM/YYYY">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>

            <div className="settings-actions">
              <button onClick={() => alert("Settings saved in this preview.")}>
                Save Changes
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Settings;
