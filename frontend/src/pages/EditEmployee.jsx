
import "../styles/EditEmployee.css";

function EditEmployee() {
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
          <a href="#" className="menu-item active"><span>♙</span> Employees</a>
          <a href="#" className="menu-item"><span>▤</span> Departments</a>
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
            <h2>Edit Employee</h2>
            <p>Update employee information and employment details.</p>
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
          <div className="edit-employee-breadcrumb">
            <span>Employees</span>
            <span>/</span>
            <span>John Anderson</span>
            <span>/</span>
            <strong>Edit Employee</strong>
          </div>

          <div className="edit-employee-heading">
            <div>
              <h2>Edit Employee Information</h2>
              <p>Modify the employee's personal and professional details.</p>
            </div>
            <span className="edit-employee-id">EMP001</span>
          </div>

          <form className="edit-employee-form">
            <div className="edit-form-section">
              <div className="edit-form-section-heading">
                <div className="edit-section-icon">♙</div>
                <div>
                  <h3>Personal Information</h3>
                  <p>Basic information about the employee.</p>
                </div>
              </div>

              <div className="edit-form-grid">
                <div className="edit-form-group">
                  <label>First Name</label>
                  <input type="text" defaultValue="John" />
                </div>

                <div className="edit-form-group">
                  <label>Last Name</label>
                  <input type="text" defaultValue="Anderson" />
                </div>

                <div className="edit-form-group">
                  <label>Date of Birth</label>
                  <input type="date" defaultValue="1995-08-12" />
                </div>

                <div className="edit-form-group">
                  <label>Gender</label>
                  <select defaultValue="Male">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="edit-form-section">
              <div className="edit-form-section-heading">
                <div className="edit-section-icon">✉</div>
                <div>
                  <h3>Contact Information</h3>
                  <p>Employee contact details and address.</p>
                </div>
              </div>

              <div className="edit-form-grid">
                <div className="edit-form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    defaultValue="john.anderson@company.com"
                  />
                </div>

                <div className="edit-form-group">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+1 555 123 4567" />
                </div>

                <div className="edit-form-group full-width">
                  <label>Address</label>
                  <input type="text" defaultValue="New York, USA" />
                </div>
              </div>
            </div>

            <div className="edit-form-section">
              <div className="edit-form-section-heading">
                <div className="edit-section-icon">▤</div>
                <div>
                  <h3>Employment Information</h3>
                  <p>Department, position and salary information.</p>
                </div>
              </div>

              <div className="edit-form-grid">
                <div className="edit-form-group">
                  <label>Department</label>
                  <select defaultValue="Engineering">
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Marketing</option>
                    <option>Finance</option>
                    <option>Sales</option>
                    <option>Operations</option>
                  </select>
                </div>

                <div className="edit-form-group">
                  <label>Position</label>
                  <input type="text" defaultValue="Software Engineer" />
                </div>

                <div className="edit-form-group">
                  <label>Hire Date</label>
                  <input type="date" defaultValue="2022-03-15" />
                </div>

                <div className="edit-form-group">
                  <label>Employment Type</label>
                  <select defaultValue="Full Time">
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>

                <div className="edit-form-group">
                  <label>Monthly Salary ($)</label>
                  <input type="number" defaultValue="5500" />
                </div>

                <div className="edit-form-group">
                  <label>Employment Status</label>
                  <select defaultValue="Active">
                    <option>Active</option>
                    <option>On Leave</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="edit-form-actions">
              <button type="button" className="edit-cancel-button">
                Cancel
              </button>
              <button type="submit" className="edit-save-button">
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditEmployee;
