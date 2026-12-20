
import "./CreateUser.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function CreateUser() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-user-main">
        <Topbar
          title="Create New User"
          subtitle="Administration / Users / Create User"
        />

        <section className="create-user-content">
          <div className="create-user-top-actions">
            <div className="create-user-heading">
              <div>
                <h1>Create New User</h1>
                <p>
                  Create a system account and assign access permissions.
                </p>
              </div>
            </div>

            <Link to="/users" className="create-user-back-button">
              <ArrowLeft size={16} />
              Back to Users
            </Link>
          </div>

          <div className="create-user-info">
            <span className="info-icon">i</span>
            <div>
              <strong>Account Information</strong>
              <p>
                Fill in the required details to create a new
                PeopleFlow user account.
              </p>
            </div>
          </div>

          <form className="create-user-form">
            <div className="create-user-section">
              <h2>Personal Information</h2>
              <p className="section-description">
                Basic information about the account holder.
              </p>

              <div className="create-user-grid">
                <div className="create-user-field">
                  <label>First Name *</label>
                  <input
                    type="text"
                    placeholder="Enter first name"
                  />
                </div>

                <div className="create-user-field">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    placeholder="Enter last name"
                  />
                </div>

                <div className="create-user-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="example@peopleflow.com"
                  />
                </div>

                <div className="create-user-field">
                  <label>Username *</label>
                  <input
                    type="text"
                    placeholder="Enter username"
                  />
                </div>

                <div className="create-user-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 555 000 0000"
                  />
                </div>

                <div className="create-user-field">
                  <label>Linked Employee</label>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select employee (optional)
                    </option>
                    <option>John Anderson</option>
                    <option>Sarah Williams</option>
                    <option>Michael Brown</option>
                    <option>Emily Davis</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="create-user-section">
              <h2>Account Credentials</h2>
              <p className="section-description">
                Set the login credentials for this account.
              </p>

              <div className="create-user-grid">
                <div className="create-user-field">
                  <label>Password *</label>
                  <input
                    type="password"
                    placeholder="Enter password"
                  />
                </div>

                <div className="create-user-field">
                  <label>Confirm Password *</label>
                  <input
                    type="password"
                    placeholder="Confirm password"
                  />
                </div>
              </div>

              <div className="password-hint">
                Password should contain at least 8 characters, including
                uppercase, lowercase and a number.
              </div>
            </div>

            <div className="create-user-section">
              <h2>Role & Permissions</h2>
              <p className="section-description">
                Choose the access level for this user.
              </p>

              <div className="create-user-grid">
                <div className="create-user-field">
                  <label>User Role *</label>
                  <select defaultValue="">
                    <option value="" disabled>Select a role</option>
                    <option value="ADMIN">Administrator</option>
                    <option value="HR">Human Resources</option>
                    <option value="MANAGER">Manager</option>
                    <option value="EMPLOYEE">Employee</option>
                  </select>
                </div>

                <div className="create-user-field">
                  <label>Account Status</label>
                  <select defaultValue="ACTIVE">
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="role-information">
                <strong>Role Information</strong>
                <p>Administrator: Full system access.</p>
                <p>
                  HR: Employee, department and HR operations access.
                </p>
                <p>
                  Manager: Access to assigned team and approval functions.
                </p>
                <p>
                  Employee: Access to personal information and requests.
                </p>
              </div>
            </div>

            <div className="create-user-actions">
              <Link
                to="/users"
                className="create-user-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="create-user-submit"
              >
                Create User
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default CreateUser;
