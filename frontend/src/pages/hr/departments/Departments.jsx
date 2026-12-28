
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus, Search, Eye, Edit, Trash2, Building2, Users
} from "lucide-react";
import {
  getDepartments,
  deleteDepartment,
} from "./departmentsData";
import "./Departments.css";

function Departments() {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState(getDepartments());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredDepartments = departments.filter((department) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      department.name.toLowerCase().includes(search) ||
      department.code.toLowerCase().includes(search) ||
      department.manager.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || department.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    deleteDepartment(id);
    setDepartments(getDepartments());
  };

  const activeCount = departments.filter(
    (department) => department.status === "Active"
  ).length;

  const totalEmployees = departments.reduce(
    (total, department) => total + Number(department.employeeCount || 0),
    0
  );

  return (
    <div className="hr-departments-page">
      <div className="hr-departments-header">
        <div>
          <h1>Departments</h1>
          <p>Manage company departments and their information.</p>
        </div>

        <button
          className="hr-department-add-btn"
          onClick={() => navigate("/hr/departments/create")}
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      <div className="hr-department-stats">
        <div className="hr-department-stat-card">
          <div className="hr-department-stat-icon blue">
            <Building2 size={22} />
          </div>
          <div>
            <span>Total Departments</span>
            <strong>{departments.length}</strong>
          </div>
        </div>

        <div className="hr-department-stat-card">
          <div className="hr-department-stat-icon green">
            <Building2 size={22} />
          </div>
          <div>
            <span>Active Departments</span>
            <strong>{activeCount}</strong>
          </div>
        </div>

        <div className="hr-department-stat-card">
          <div className="hr-department-stat-icon purple">
            <Users size={22} />
          </div>
          <div>
            <span>Total Employees</span>
            <strong>{totalEmployees}</strong>
          </div>
        </div>
      </div>

      <div className="hr-department-content">
        <div className="hr-department-toolbar">
          <div className="hr-department-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search departments..."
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

        <div className="hr-department-table-wrapper">
          <table className="hr-department-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Code</th>
                <th>Manager</th>
                <th>Location</th>
                <th>Employees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDepartments.length > 0 ? (
                filteredDepartments.map((department) => (
                  <tr key={department.id}>
                    <td>
                      <div className="hr-department-name">
                        <div className="hr-department-avatar">
                          <Building2 size={18} />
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
                        className={`hr-department-status ${department.status.toLowerCase()}`}
                      >
                        {department.status}
                      </span>
                    </td>

                    <td>
                      <div className="hr-department-actions">
                        <button
                          title="View"
                          onClick={() =>
                            navigate(`/hr/departments/${department.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() =>
                            navigate(`/hr/departments/${department.id}/edit`)
                          }
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          title="Delete"
                          className="delete"
                          onClick={() => handleDelete(department.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="hr-department-empty">
                    No departments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Departments;
