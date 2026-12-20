
import "./Users.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import {
  Users as UsersIcon,
  UserCheck,
  ShieldCheck,
  UserX,
  Plus,
} from "lucide-react";

function Users() {
  const users = [
    { id: "USR-001", name: "John Anderson", email: "john@peopleflow.com", role: "EMPLOYEE", status: "Active" },
    { id: "USR-002", name: "Sarah Williams", email: "sarah@peopleflow.com", role: "HR", status: "Active" },
    { id: "USR-003", name: "Michael Brown", email: "michael@peopleflow.com", role: "MANAGER", status: "Active" },
    { id: "USR-004", name: "Emily Davis", email: "emily@peopleflow.com", role: "EMPLOYEE", status: "Inactive" },
    { id: "USR-005", name: "David Wilson", email: "david@peopleflow.com", role: "ADMIN", status: "Active" },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="users-main">
        <Topbar
          title="User Management"
          subtitle="Administration / Manage system accounts and permissions"
        />

        <section className="users-content">
          <div className="users-heading">
            <div>
              <h1>User Management</h1>
              <p>Manage system accounts, roles and access permissions.</p>
            </div>

            <Link to="/users/new" className="users-add-button">
              <Plus size={17} />
              Add User
            </Link>
          </div>

          <div className="users-stats">
            <div className="user-stat-card">
              <div className="user-stat-icon blue">
                <UsersIcon size={21} />
              </div>
              <div>
                <span>Total Users</span>
                <strong>248</strong>
                <small>All registered accounts</small>
              </div>
            </div>

            <div className="user-stat-card">
              <div className="user-stat-icon green">
                <UserCheck size={21} />
              </div>
              <div>
                <span>Active Users</span>
                <strong>231</strong>
                <small>Currently active</small>
              </div>
            </div>

            <div className="user-stat-card">
              <div className="user-stat-icon purple">
                <ShieldCheck size={21} />
              </div>
              <div>
                <span>Administrators</span>
                <strong>3</strong>
                <small>System administrators</small>
              </div>
            </div>

            <div className="user-stat-card">
              <div className="user-stat-icon orange">
                <UserX size={21} />
              </div>
              <div>
                <span>Inactive Users</span>
                <strong>17</strong>
                <small>Disabled accounts</small>
              </div>
            </div>
          </div>

          <div className="users-table-panel">
            <div className="users-table-heading">
              <div>
                <h2>System Users</h2>
                <p>View and manage registered users.</p>
              </div>

              <div className="users-filters">
                <input type="text" placeholder="Search users..." />

                <select defaultValue="all">
                  <option value="all">All Roles</option>
                  <option value="ADMIN">Admin</option>
                  <option value="HR">HR</option>
                  <option value="MANAGER">Manager</option>
                  <option value="EMPLOYEE">Employee</option>
                </select>

                <select defaultValue="all">
                  <option value="all">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="users-table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>User ID</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div className="user-name-cell">
                          <div className="user-avatar">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{user.name}</strong>
                            <small>{user.email}</small>
                          </div>
                        </div>
                      </td>

                      <td>{user.id}</td>

                      <td>
                        <span className={`user-role ${user.role.toLowerCase()}`}>
                          {user.role}
                        </span>
                      </td>

                      <td>
                        <span className={`user-status ${user.status.toLowerCase()}`}>
                          {user.status}
                        </span>
                      </td>

                      <td>
                        <div className="user-actions">
                          <Link to={`/users/${user.id}`}>View</Link>
                          <Link to={`/users/${user.id}/edit`}>Edit</Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="users-pagination">
              <span>Showing 1–5 of 248 users</span>

              <div>
                <button>Previous</button>
                <button className="selected">1</button>
                <button>2</button>
                <button>3</button>
                <button>Next</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Users;
