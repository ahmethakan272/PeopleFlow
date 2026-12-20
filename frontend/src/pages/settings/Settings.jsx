
import "./Settings.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";

function Settings() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="settings-main">
        <Topbar
          title="Settings"
          subtitle="Manage your organization information"
        />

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
                <input
                  type="text"
                  defaultValue="PeopleFlow Corporation"
                />
              </div>

              <div className="settings-field">
                <label>Contact Email</label>
                <input
                  type="email"
                  defaultValue="info@peopleflow.com"
                />
              </div>

              <div className="settings-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  defaultValue="+1 555 123 4567"
                />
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
                  <option value="Europe/Istanbul">
                    Europe/Istanbul (UTC+3)
                  </option>
                  <option value="Europe/London">
                    Europe/London
                  </option>
                  <option value="America/New_York">
                    America/New_York
                  </option>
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
              <button
                onClick={() =>
                  alert("Settings saved in this preview.")
                }
              >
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
