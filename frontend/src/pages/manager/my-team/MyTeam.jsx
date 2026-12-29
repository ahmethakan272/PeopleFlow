import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  Eye,
  UsersRound,
} from "lucide-react";

import api from "../../../api/axios";
import "./MyTeam.css";

function MyTeam() {
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/employees/manager");

        setMembers(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to fetch team members:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load team members."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .toLowerCase()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const getStatusClass = (status) => {
    return (status || "unknown")
      .toLowerCase()
      .replaceAll("_", "-");
  };

  const departments = useMemo(() => {
    return [
      ...new Set(
        members
          .map((member) => member.departmentName)
          .filter(Boolean)
      ),
    ];
  }, [members]);

  const statuses = useMemo(() => {
    return [
      ...new Set(
        members
          .map((member) => member.status)
          .filter(Boolean)
      ),
    ];
  }, [members]);

  const stats = useMemo(() => ({
    total: members.length,
    active: members.filter(
      (member) => member.status === "ACTIVE"
    ).length,
    inactive: members.filter(
      (member) => member.status && member.status !== "ACTIVE"
    ).length,
  }), [members]);

  const filteredMembers = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return members.filter((member) => {
      const fullName =
        `${member.firstName || ""} ${member.lastName || ""}`.trim();

      const matchesSearch =
        fullName.toLowerCase().includes(search) ||
        String(member.employeeNumber || "").toLowerCase().includes(search) ||
        String(member.email || "").toLowerCase().includes(search) ||
        String(member.positionName || "").toLowerCase().includes(search);

      const matchesDepartment =
        departmentFilter === "All" ||
        member.departmentName === departmentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        member.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [members, searchTerm, departmentFilter, statusFilter]);

  const getInitials = (firstName, lastName) => {
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  return (
    <div className="manager-team-page">
      <div className="manager-team-header">
        <div>
          <h1>My Team</h1>
          <p>View information about your team members.</p>
        </div>
      </div>

      <div className="manager-team-stats">
        <div className="manager-team-stat-card">
          <div className="manager-team-stat-icon blue">
            <Users size={22} />
          </div>
          <div>
            <span>Total Team Members</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="manager-team-stat-card">
          <div className="manager-team-stat-icon green">
            <UserCheck size={22} />
          </div>
          <div>
            <span>Active Employees</span>
            <h2>{stats.active}</h2>
          </div>
        </div>

        <div className="manager-team-stat-card">
          <div className="manager-team-stat-icon orange">
            <UserX size={22} />
          </div>
          <div>
            <span>Other Statuses</span>
            <h2>{stats.inactive}</h2>
          </div>
        </div>
      </div>

      <div className="manager-team-content">
        <div className="manager-team-toolbar">
          <div className="manager-team-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name, employee number, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>
        </div>

        <div className="manager-team-table-wrapper">
          <table className="manager-team-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Position</th>
                <th>Email</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7">
                    <div className="manager-team-empty">
                      Loading team members...
                    </div>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="7">
                    <div className="manager-team-empty">
                      <h3>Could not load team</h3>
                      <p>{error}</p>
                    </div>
                  </td>
                </tr>
              ) : filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <div className="manager-team-employee">
                        <div className="manager-team-avatar">
                          {getInitials(member.firstName, member.lastName)}
                        </div>
                        <span>
                          {member.firstName} {member.lastName}
                        </span>
                      </div>
                    </td>

                    <td>{member.employeeNumber || "—"}</td>
                    <td>{member.departmentName || "—"}</td>
                    <td>{member.positionName || "—"}</td>
                    <td>{member.email || "—"}</td>

                    <td>
                      <span
                        className={`manager-team-status ${getStatusClass(
                          member.status
                        )}`}
                      >
                        {formatStatus(member.status)}
                      </span>
                    </td>

                    <td>
                      <div className="manager-team-actions">
                        <button
                          title="View Details"
                          onClick={() =>
                            navigate(`/manager/my-team/${member.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="manager-team-empty">
                      <UsersRound size={35} />
                      <h3>No team members found</h3>
                      <p>Try changing your search or filters.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="manager-team-footer">
          Showing {filteredMembers.length} of {members.length} team members
        </div>
      </div>
    </div>
  );
}

export default MyTeam;
