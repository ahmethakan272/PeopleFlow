
import "../styles/EditUser.css";

function EditUser() {
  return (
    <div className="edit-user-layout">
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

      <main className="edit-user-main">
        <header className="edit-user-topbar">
          <span>Administration / Users / Edit User</span>
          <div>Admin User</div>
        </header>

        <section className="edit-user-content">
          <div className="edit-user-heading">
            <div>
              <h1>Edit User</h1>
              <p>Update account details, credentials and access permissions.</p>
            </div>
            <span className="edit-user-id">USR-001</span>
          </div>

          <div className="edit-user-profile">
            <div className="edit-user-avatar">J</div>
            <div>
              <h2>John Anderson</h2>
              <p>john@peopleflow.com</p>
              <span className="edit-user-status">Active Account</span>
            </div>
          </div>

          <form className="edit-user-form">
            <div className="edit-user-section">
              <h2>Personal Information</h2>
              <p>Update the user's basic account information.</p>

              <div className="edit-user-grid">
                <div className="edit-user-field">
                  <label>First Name *</label>
                  <input type="text" defaultValue="John" />
                </div>
                <div className="edit-user-field">
                  <label>Last Name *</label>
                  <input type="text" defaultValue="Anderson" />
                </div>
                <div className="edit-user-field">
                  <label>Email Address *</label>
                  <input type="email" defaultValue="john@peopleflow.com" />
                </div>
                <div className="edit-user-field">
                  <label>Username *</label>
                  <input type="text" defaultValue="john.anderson" />
                </div>
                <div className="edit-user-field">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+1 555 123 4567" />
                </div>
                <div className="edit-user-field">
                  <label>Linked Employee</label>
                  <select defaultValue="john">
                    <option value="john">John Anderson</option>
                    <option value="sarah">Sarah Williams</option>
                    <option value="michael">Michael Brown</option>
                    <option value="none">No linked employee</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="edit-user-section">
              <h2>Change Password</h2>
              <p>Leave these fields empty if you do not want to change the password.</p>

              <div className="edit-user-grid">
                <div className="edit-user-field">
                  <label>New Password</label>
                  <input type="password" placeholder="Enter new password" />
                </div>
                <div className="edit-user-field">
                  <label>Confirm New Password</label>
                  <input type="password" placeholder="Confirm new password" />
                </div>
              </div>
            </div>

            <div className="edit-user-section">
              <h2>Role & Permissions</h2>
              <p>Manage the user's system access level.</p>

              <div className="edit-user-grid">
                <div className="edit-user-field">
                  <label>User Role *</label>
                  <select defaultValue="EMPLOYEE">
                    <option value="ADMIN">Administrator</option>
                    <option value="HR">Human Resources</option>
                    <option value="MANAGER">Manager</option>
                    <option value="EMPLOYEE">Employee</option>
                  </select>
                </div>
                <div className="edit-user-field">
                  <label>Account Status</label>
                  <select defaultValue="ACTIVE">
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="edit-user-role-info">
                <strong>Current Role: EMPLOYEE</strong>
                <p>This user can access their own profile, leave requests, payroll and performance information.</p>
              </div>
            </div>

            <div className="edit-user-actions">
              <button type="button" className="edit-user-cancel">Cancel</button>
              <button type="submit" className="edit-user-save">Save Changes</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditUser;
