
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

import { getTeamMembers } from "./myTeamData";
import "./MyTeam.css";

function MyTeam() {
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setMembers(getTeamMembers());
  }, []);

  const departments = useMemo(() => {
    return [...new Set(members.map((member) => member.department))];
  }, [members]);

  const stats = useMemo(() => ({
    total: members.length,
    active: members.filter(
      (member) => member.employmentStatus === "Active"
    ).length,
    onLeave: members.filter(
      (member) => member.employmentStatus === "On Leave"
    ).length,
  }), [members]);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const fullName = `${member.firstName} ${member.lastName}`;

      const matchesSearch =
        fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.position.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        departmentFilter === "All" ||
        member.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        member.employmentStatus === statusFilter;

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
          <p>View and manage information about your team members.</p>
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
            <span>On Leave</span>
            <h2>{stats.onLeave}</h2>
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
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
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
              {filteredMembers.length > 0 ? (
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

                    <td>{member.employeeNumber}</td>
                    <td>{member.department}</td>
                    <td>{member.position}</td>
                    <td>{member.email}</td>

                    <td>
                      <span
                        className={`manager-team-status ${member.employmentStatus
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {member.employmentStatus}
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
