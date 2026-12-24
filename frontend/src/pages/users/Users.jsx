import "./Users.css";
import { useEffect, useMemo, useState } from "react";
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
import api from "../../api/axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await api.get("/users");
        setUsers(response.data);
      } catch (err) {
        console.error("Users could not be loaded:", err);
        setError("Users could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        user.username?.toLowerCase().includes(searchText) ||
        user.email?.toLowerCase().includes(searchText) ||
        String(user.id).includes(searchText);

      const roles = user.roles || [];
      const matchesRole =
        roleFilter === "all" || roles.includes(roleFilter);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "Active" && user.enabled) ||
        (statusFilter === "Inactive" && !user.enabled);

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const activeCount = users.filter((user) => user.enabled).length;
  const inactiveCount = users.length - activeCount;
  const adminCount = users.filter((user) =>
    user.roles?.includes("ADMIN")
  ).length;

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  const startItem = filteredUsers.length === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(startIndex + usersPerPage, filteredUsers.length);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search, roleFilter, statusFilter]);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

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
                <strong>{users.length}</strong>
                <small>All registered accounts</small>
              </div>
            </div>

            <div className="user-stat-card">
              <div className="user-stat-icon green">
                <UserCheck size={21} />
              </div>
              <div>
                <span>Active Users</span>
                <strong>{activeCount}</strong>
                <small>Currently active</small>
              </div>
            </div>

            <div className="user-stat-card">
              <div className="user-stat-icon purple">
                <ShieldCheck size={21} />
              </div>
              <div>
                <span>Administrators</span>
                <strong>{adminCount}</strong>
                <small>System administrators</small>
              </div>
            </div>

            <div className="user-stat-card">
              <div className="user-stat-icon orange">
                <UserX size={21} />
              </div>
              <div>
                <span>Inactive Users</span>
                <strong>{inactiveCount}</strong>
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
                <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="all">All Roles</option>
                  <option value="ADMIN">Admin</option>
                  <option value="HR">HR</option>
                  <option value="MANAGER">Manager</option>
                  <option value="EMPLOYEE">Employee</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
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
                  {loading ? (
                    <tr>
                      <td colSpan="5">Loading users...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="5">{error}</td>
                    </tr>
                  ) : filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan="5">No users found.</td>
                    </tr>
                  ) : (
                    paginatedUsers.map((user) => {
                      const roles = user.roles || [];
                      const status = user.enabled ? "Active" : "Inactive";

                      return (
                        <tr key={user.id}>
                          <td>
                            <div className="user-name-cell">
                              <div className="user-avatar">
                                {(user.username || "?").charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <strong>{user.username}</strong>
                                <small>{user.email}</small>
                              </div>
                            </div>
                          </td>

                          <td>USR-{String(user.id).padStart(3, "0")}</td>

                          <td>
                            <div className="user-role-list">
                              {roles.map((role) => (
                                <span
                                  key={role}
                                  className={`user-role ${role.toLowerCase()}`}
                                >
                                  {role}
                                </span>
                              ))}
                            </div>
                          </td>

                          <td>
                            <span className={`user-status ${status.toLowerCase()}`}>
                              {status}
                            </span>
                          </td>

                          <td>
                            <div className="user-actions">
                              <Link to={`/users/${user.id}`}>View</Link>
                              <Link to={`/users/${user.id}/edit`}>Edit</Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {!loading && !error && filteredUsers.length > 0 && (
              <div className="users-pagination">
                <span>
                  Showing {startItem}-{endItem} of {filteredUsers.length} users
                </span>

                <div className="pagination-controls">
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => (
                    <button
                      type="button"
                      key={index + 1}
                      className={currentPage === index + 1 ? "active" : ""}
                      onClick={() => goToPage(index + 1)}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Users;
