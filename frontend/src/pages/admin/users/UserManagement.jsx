import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Mail,
  Edit,
  Eye,
} from "lucide-react";

import api from "../../../api/axios";
import "./UserManagement.css";

function UserManagement() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const pageSize = 6;

  // Kullanıcıları backend'den getir
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/users");
      setUsers(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Users could not be loaded. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Arama ve filtreleme
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        `${user.username || ""} ${user.email || ""}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const userRoles = user.roles || [];

      const roleMatch =
        roleFilter === "All" || userRoles.includes(roleFilter);

      const status = user.enabled ? "Active" : "Inactive";

      const statusMatch =
        statusFilter === "All" || status === statusFilter;

      return searchMatch && roleMatch && statusMatch;
    });
  }, [users, search, roleFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / pageSize)
  );

  const visibleUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // İstatistikler
  const activeCount = users.filter((user) => user.enabled).length;

  const inactiveCount = users.filter((user) => !user.enabled).length;

  const adminCount = users.filter((user) =>
    user.roles?.includes("ADMIN")
  ).length;

  // Kullanıcı silme
  const handleDelete = async (user) => {
    if (!user || user.username === "admin") return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.username}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(user.id);
      setError("");

      await api.delete(`/users/${user.id}`);

      const updatedUsers = users.filter(
        (item) => item.id !== user.id
      );

      setUsers(updatedUsers);

      const remainingCount = filteredUsers.length - 1;
      const newTotalPages = Math.max(
        1,
        Math.ceil(remainingCount / pageSize)
      );

      if (currentPage > newTotalPages) {
        setCurrentPage(newTotalPages);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "User could not be deleted. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getRoleLabel = (role) => {
    const labels = {
      ADMIN: "Administrator",
      HR: "HR",
      MANAGER: "Manager",
      EMPLOYEE: "Employee",
    };

    return labels[role] || role;
  };

  const getInitials = (username = "") =>
    username
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="users-page">
      <div className="users-page-header">
        <div>
          <h1>User Management</h1>
          <p>Manage user accounts, roles and access permissions.</p>
        </div>

        <button
          type="button"
          className="users-add-btn"
          onClick={() => navigate("/admin/users/create")}
        >
          <Plus size={18} />
          Add User
        </button>
      </div>

      {error && (
        <div className="user-form-error">
          {error}
        </div>
      )}

      <div className="users-stats">
        <div className="users-stat-card">
          <div className="users-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <span>Total Users</span>
            <h2>{loading ? "..." : users.length}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <span>Active Users</span>
            <h2>{loading ? "..." : activeCount}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon orange">
            <UserX size={21} />
          </div>
          <div>
            <span>Inactive Users</span>
            <h2>{loading ? "..." : inactiveCount}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon purple">
            <ShieldCheck size={21} />
          </div>
          <div>
            <span>Administrators</span>
            <h2>{loading ? "..." : adminCount}</h2>
          </div>
        </div>
      </div>

      <div className="users-table-card">
        <div className="users-table-heading">
          <div>
            <h2>All Users</h2>
            <span>
              {loading ? "Loading users..." : `${filteredUsers.length} user accounts found`}
            </span>
          </div>
        </div>

        <div className="users-toolbar">
          <div className="users-search">
            <Search size={18} />
            <input
              placeholder="Search username or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="users-filters">
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Roles</option>
              <option value="ADMIN">Administrator</option>
              <option value="HR">HR</option>
              <option value="MANAGER">Manager</option>
              <option value="EMPLOYEE">Employee</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Status</option>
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
                <th>Email Address</th>
                <th>Role</th>
                <th>Created Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">
                    <div className="users-empty">
                      Loading users...
                    </div>
                  </td>
                </tr>
              ) : visibleUsers.length > 0 ? (
                visibleUsers.map((user) => {
                  const userRoles = user.roles || [];
                  const primaryRole = userRoles[0] || "EMPLOYEE";
                  const status = user.enabled ? "Active" : "Inactive";

                  return (
                    <tr key={user.id}>
                      <td>
                        <div className="users-person">
                          <div className="users-avatar">
                            {getInitials(user.username)}
                          </div>
                          <strong>{user.username}</strong>
                        </div>
                      </td>

                      <td>
                        <div className="users-email">
                          <Mail size={15} />
                          {user.email}
                        </div>
                      </td>

                      <td>
                        <span
                          className={`users-role role-${primaryRole.toLowerCase()}`}
                        >
                          {userRoles.map(getRoleLabel).join(", ") || "Not assigned"}
                        </span>
                      </td>

                      <td>{formatDate(user.createdAt)}</td>

                      <td>
                        <span className={`users-status ${status.toLowerCase()}`}>
                          <span />
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="users-action-group">
                          <button
                            type="button"
                            className="users-action-btn"
                            title="View user"
                            onClick={() =>
                              navigate(`/admin/users/${user.id}`)
                            }
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            type="button"
                            className="users-action-btn"
                            title="Edit user"
                            onClick={() =>
                              navigate(`/admin/users/${user.id}/edit`)
                            }
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            type="button"
                            className="users-action-btn users-delete-btn"
                            title="Delete user"
                            onClick={() => handleDelete(user)}
                            disabled={
                              user.username === "admin" ||
                              deletingId === user.id
                            }
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6">
                    <div className="users-empty">
                      <Users size={30} />
                      <strong>No users found</strong>
                      <span>Try changing your search or filters.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="users-pagination">
          <span>
            Showing{" "}
            {filteredUsers.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" - "}
            {Math.min(currentPage * pageSize, filteredUsers.length)}
            {" of "}
            {filteredUsers.length} users
          </span>

          <div>
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserManagement;
