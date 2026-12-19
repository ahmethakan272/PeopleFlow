
import "../styles/AddDepartment.css";

function AddDepartment() {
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
            <h2>Add Department</h2>
            <p>Create a new department in your organization.</p>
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
          <div className="add-department-breadcrumb">
            <span>Departments</span>
            <span>/</span>
            <strong>Add Department</strong>
          </div>

          <div className="add-department-heading">
            <h2>Create New Department</h2>
            <p>Enter the details below to add a new company department.</p>
          </div>

          <form className="add-department-form">
            <div className="add-department-section">
              <div className="add-department-section-heading">
                <div className="add-department-icon">▤</div>
                <div>
                  <h3>Department Information</h3>
                  <p>Basic information about the department.</p>
                </div>
              </div>

              <div className="add-department-grid">
                <div className="add-department-field">
                  <label>Department Name *</label>
                  <input type="text" placeholder="e.g. Engineering" />
                </div>

                <div className="add-department-field">
                  <label>Department Code *</label>
                  <input type="text" placeholder="e.g. DEP007" />
                </div>

                <div className="add-department-field">
                  <label>Department Manager</label>
                  <select defaultValue="">
                    <option value="" disabled>Select a manager</option>
                    <option>Michael Scott</option>
                    <option>Sarah Johnson</option>
                    <option>David Miller</option>
                    <option>Emily Davis</option>
                  </select>
                </div>

                <div className="add-department-field">
                  <label>Department Status</label>
                  <select defaultValue="Active">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <div className="add-department-field">
                  <label>Annual Budget ($)</label>
                  <input type="number" placeholder="e.g. 250000" />
                </div>

                <div className="add-department-field">
                  <label>Established Date</label>
                  <input type="date" />
                </div>

                <div className="add-department-field full-width">
                  <label>Department Description</label>
                  <textarea
                    rows="4"
                    placeholder="Write a short description about this department..."
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="add-department-actions">
              <button type="button" className="add-department-cancel">
                Cancel
              </button>
              <button type="submit" className="add-department-save">
                Create Department
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddDepartment;
