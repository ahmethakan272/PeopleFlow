
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Users,
} from "lucide-react";

import { getEmployees, deleteEmployee } from "./employeesData";
import "./Employees.css";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState(getEmployees);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");

  const departments = [
    ...new Set(employees.map((employee) => employee.department)),
  ];

  const filteredEmployees = employees.filter((employee) => {
    const fullName = `${employee.firstName} ${employee.lastName}`;

    const matchesSearch =
      fullName.toLowerCase().includes(search.toLowerCase()) ||
      employee.employeeNumber.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      departmentFilter === "ALL" ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    deleteEmployee(id);
    setEmployees(getEmployees());
  };

  const getStatusLabel = (status) => {
    const labels = {
      ACTIVE: "Active",
      ON_LEAVE: "On Leave",
      INACTIVE: "Inactive",
    };

    return labels[status] || status;
  };

  return (
    <div className="hr-employees-page">
      <div className="hr-employees-header">
        <div>
          <h1>Employees</h1>
          <p>Manage and view your organization's employees.</p>
        </div>

        <button
          className="hr-employee-add-btn"
          onClick={() => navigate("/hr/employees/create")}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="hr-employee-stats">
        <div className="hr-employee-stat-card">
          <div className="hr-employee-stat-icon">
            <Users size={22} />
          </div>
          <div>
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="hr-employee-stat-card">
          <div className="hr-employee-stat-icon active">
            <Users size={22} />
          </div>
          <div>
            <span>Active Employees</span>
            <h2>
              {employees.filter((e) => e.employmentStatus === "ACTIVE").length}
            </h2>
          </div>
        </div>

        <div className="hr-employee-stat-card">
          <div className="hr-employee-stat-icon leave">
            <Users size={22} />
          </div>
          <div>
            <span>On Leave</span>
            <h2>
              {employees.filter((e) => e.employmentStatus === "ON_LEAVE").length}
            </h2>
          </div>
        </div>
      </div>

      <div className="hr-employee-table-card">
        <div className="hr-employee-toolbar">
          <div className="hr-employee-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="ALL">All Departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>

        <div className="hr-employee-table-wrapper">
          <table className="hr-employee-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Position</th>
                <th>Hire Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="hr-employee-person">
                        <div className="hr-employee-avatar">
                          {employee.firstName.charAt(0)}
                          {employee.lastName.charAt(0)}
                        </div>
                        <div>
                          <strong>
                            {employee.firstName} {employee.lastName}
                          </strong>
                          <span>{employee.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{employee.employeeNumber}</td>
                    <td>{employee.department}</td>
                    <td>{employee.position}</td>
                    <td>{employee.hireDate}</td>

                    <td>
                      <span
                        className={`hr-employee-status ${employee.employmentStatus.toLowerCase()}`}
                      >
                        {getStatusLabel(employee.employmentStatus)}
                      </span>
                    </td>

                    <td>
                      <div className="hr-employee-actions">
                        <button
                          title="View Details"
                          onClick={() =>
                            navigate(`/hr/employees/${employee.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit Employee"
                          onClick={() =>
                            navigate(`/hr/employees/${employee.id}/edit`)
                          }
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          className="delete"
                          title="Delete Employee"
                          onClick={() => handleDelete(employee.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="hr-employee-empty">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="hr-employee-table-footer">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>
    </div>
  );
}

export default Employees;
