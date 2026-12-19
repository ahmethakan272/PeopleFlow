
import "../styles/EditDepartment.css";

function EditDepartment() {
  return (
    <div className="edit-department-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>PeopleFlow</h2>
        </div>

        <nav className="sidebar-menu">
          <p className="menu-label">MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#" className="active">Departments</a>
          <a href="#">Leave Management</a>
          <a href="#">Payroll</a>
          <a href="#">Performance</a>

          <p className="menu-label">MANAGEMENT</p>
          <a href="#">Users</a>
          <a href="#">Reports</a>
          <a href="#">Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="edit-department-main">
        <header className="topbar">
          <div>
            <h3>Edit Department</h3>
            <p>Update department information</p>
          </div>
          <div className="topbar-profile">
            <span>John Doe</span>
            <div className="user-avatar">JD</div>
          </div>
        </header>

        <div className="edit-department-content">
          <div className="department-breadcrumb">
            <span>Departments</span>
            <span>/</span>
            <span>Engineering</span>
            <span>/</span>
            <strong>Edit Department</strong>
          </div>

          <div className="edit-department-heading">
            <div>
              <h1>Edit Department</h1>
              <p>Modify the department details below.</p>
            </div>
          </div>

          <form className="edit-department-form">
            <section className="edit-department-section">
              <div className="edit-section-heading">
                <h2>Department Information</h2>
                <p>Basic information about the department.</p>
              </div>

              <div className="edit-department-grid">
                <div className="edit-department-field">
                  <label>Department Name *</label>
                  <input type="text" defaultValue="Engineering" />
                </div>

                <div className="edit-department-field">
                  <label>Department Code *</label>
                  <input type="text" defaultValue="ENG" />
                </div>

                <div className="edit-department-field">
                  <label>Department Manager *</label>
                  <select defaultValue="john">
                    <option value="john">John Anderson</option>
                    <option value="sarah">Sarah Williams</option>
                    <option value="michael">Michael Brown</option>
                  </select>
                </div>

                <div className="edit-department-field">
                  <label>Status</label>
                  <select defaultValue="active">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="edit-department-field">
                  <label>Annual Budget ($)</label>
                  <input type="number" defaultValue="650000" />
                </div>

                <div className="edit-department-field">
                  <label>Established Date</label>
                  <input type="date" defaultValue="2020-01-15" />
                </div>

                <div className="edit-department-field full-width">
                  <label>Description</label>
                  <textarea
                    rows="5"
                    defaultValue="Responsible for software development, system architecture, technical infrastructure, and engineering operations."
                  />
                </div>
              </div>
            </section>

            <div className="edit-department-actions">
              <button type="button" className="edit-cancel-button">
                Cancel
              </button>
              <button type="submit" className="edit-save-button">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default EditDepartment;
