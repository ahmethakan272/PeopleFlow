
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Building2,
  Users,
  CheckCircle,
  Eye,
} from "lucide-react";

import { getDepartments } from "./departmentsData";
import "./Departments.css";

function Departments() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setDepartments(getDepartments());
  }, []);

  const stats = useMemo(() => ({
    total: departments.length,
    active: departments.filter(
      (department) => department.status === "Active"
    ).length,
    employees: departments.reduce(
      (total, department) => total + Number(department.employeeCount || 0),
      0
    ),
  }), [departments]);

  const filteredDepartments = useMemo(() => {
    return departments.filter((department) => {
      const matchesSearch =
        department.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        department.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        department.manager.toLowerCase().includes(searchTerm.toLowerCase()) ||
        department.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || department.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [departments, searchTerm, statusFilter]);

  return (
    <div className="manager-departments-page">
      <div className="manager-departments-header">
        <div>
          <h1>Departments</h1>
          <p>View department information across the organization.</p>
        </div>
      </div>

      <div className="manager-departments-stats">
        <div className="manager-department-stat-card">
          <div className="manager-department-stat-icon blue">
            <Building2 size={22} />
          </div>
          <div>
            <span>Total Departments</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="manager-department-stat-card">
          <div className="manager-department-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Active Departments</span>
            <h2>{stats.active}</h2>
          </div>
        </div>

        <div className="manager-department-stat-card">
          <div className="manager-department-stat-icon purple">
            <Users size={22} />
          </div>
          <div>
            <span>Total Employees</span>
            <h2>{stats.employees}</h2>
          </div>
        </div>
      </div>

      <div className="manager-departments-content">
        <div className="manager-departments-toolbar">
          <div className="manager-departments-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search department, code, manager..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="manager-departments-table-wrapper">
          <table className="manager-departments-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Code</th>
                <th>Manager</th>
                <th>Location</th>
                <th>Employees</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDepartments.length > 0 ? (
                filteredDepartments.map((department) => (
                  <tr key={department.id}>
                    <td>
                      <div className="manager-department-name">
                        <div className="manager-department-avatar">
                          <Building2 size={17} />
                        </div>
                        <strong>{department.name}</strong>
                      </div>
                    </td>

                    <td>{department.code}</td>
                    <td>{department.manager}</td>
                    <td>{department.location}</td>
                    <td>{department.employeeCount}</td>

                    <td>
                      <span
                        className={`manager-department-status ${department.status.toLowerCase()}`}
                      >
                        {department.status}
                      </span>
                    </td>

                    <td>
                      <div className="manager-department-actions">
                        <button
                          title="View Details"
                          onClick={() =>
                            navigate(`/manager/departments/${department.id}`)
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
                    <div className="manager-departments-empty">
                      <Building2 size={35} />
                      <h3>No departments found</h3>
                      <p>Try changing your search or filters.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="manager-departments-footer">
          Showing {filteredDepartments.length} of {departments.length} departments
        </div>
      </div>
    </div>
  );
}

export default Departments;
