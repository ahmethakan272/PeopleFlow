
import "../styles/AddEmployee.css";

function AddEmployee() {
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
            <h2>Add Employee</h2>
            <p>Create a new employee record.</p>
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
          <div className="add-employee-heading">
            <div>
              <h2>New Employee</h2>
              <p>Fill in the information below to add a new employee.</p>
            </div>
            <a href="#" className="back-employees-button">← Back to Employees</a>
          </div>

          <form className="add-employee-form">
            <div className="employee-form-section">
              <div className="form-section-heading">
                <div className="form-section-icon">♙</div>
                <div>
                  <h3>Personal Information</h3>
                  <p>Basic information about the employee.</p>
                </div>
              </div>

              <div className="employee-form-grid">
                <div className="employee-form-group">
                  <label>First Name *</label>
                  <input type="text" placeholder="Enter first name" />
                </div>

                <div className="employee-form-group">
                  <label>Last Name *</label>
                  <input type="text" placeholder="Enter last name" />
                </div>

                <div className="employee-form-group">
                  <label>Date of Birth</label>
                  <input type="date" />
                </div>

                <div className="employee-form-group">
                  <label>Gender</label>
                  <select defaultValue="">
                    <option value="" disabled>Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="employee-form-section">
              <div className="form-section-heading">
                <div className="form-section-icon">✉</div>
                <div>
                  <h3>Contact Information</h3>
                  <p>Employee contact details.</p>
                </div>
              </div>

              <div className="employee-form-grid">
                <div className="employee-form-group">
                  <label>Email Address *</label>
                  <input type="email" placeholder="example@company.com" />
                </div>

                <div className="employee-form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+90 5XX XXX XX XX" />
                </div>

                <div className="employee-form-group full-width">
                  <label>Address</label>
                  <input type="text" placeholder="Enter full address" />
                </div>
              </div>
            </div>

            <div className="employee-form-section">
              <div className="form-section-heading">
                <div className="form-section-icon">▤</div>
                <div>
                  <h3>Employment Information</h3>
                  <p>Department, position and employment details.</p>
                </div>
              </div>

              <div className="employee-form-grid">
                <div className="employee-form-group">
                  <label>Department *</label>
                  <select defaultValue="">
                    <option value="" disabled>Select department</option>
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Marketing</option>
                    <option>Finance</option>
                    <option>Sales</option>
                    <option>Operations</option>
                  </select>
                </div>

                <div className="employee-form-group">
                  <label>Position *</label>
                  <input type="text" placeholder="Enter job position" />
                </div>

                <div className="employee-form-group">
                  <label>Hire Date *</label>
                  <input type="date" />
                </div>

                <div className="employee-form-group">
                  <label>Employment Type</label>
                  <select defaultValue="">
                    <option value="" disabled>Select employment type</option>
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Contract</option>
                    <option>Intern</option>
                  </select>
                </div>

                <div className="employee-form-group">
                  <label>Salary</label>
                  <input type="number" placeholder="Enter salary" />
                </div>

                <div className="employee-form-group">
                  <label>Employment Status</label>
                  <select defaultValue="Active">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="employee-form-actions">
              <button type="button" className="cancel-employee-button">
                Cancel
              </button>
              <button type="submit" className="save-employee-button">
                Save Employee
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddEmployee;
