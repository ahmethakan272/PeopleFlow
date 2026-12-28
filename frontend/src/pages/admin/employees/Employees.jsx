import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  ChevronLeft,
  ChevronRight,
  Filter,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Trash2,
  Eye,
  Edit,
} from "lucide-react";
import api from "../../../api/axios";
import "./Employees.css";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load employees."
      );
    } finally {
      setLoading(false);
    }
  };

  const departments = useMemo(() => {
    return [
      ...new Set(
        employees
          .map((employee) => employee.departmentName)
          .filter(Boolean)
      ),
    ].sort();
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const fullName = `${employee.firstName || ""} ${employee.lastName || ""}`;

      const searchMatch = [
        fullName,
        employee.email,
        employee.employeeNumber,
        employee.positionName,
        employee.departmentName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const departmentMatch =
        department === "All" ||
        employee.departmentName === department;

      const statusMatch =
        status === "All" ||
        employee.status === status;

      return searchMatch && departmentMatch && statusMatch;
    });
  }, [employees, search, department, status]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / pageSize)
  );

  const visibleEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeCount = employees.filter(
    (employee) => employee.status === "ACTIVE"
  ).length;

  const inactiveCount = employees.filter(
    (employee) => employee.status === "INACTIVE"
  ).length;

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this employee?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/employees/${id}`);

      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );

      setCurrentPage((page) => {
        const remainingCount = filteredEmployees.length - 1;
        const remainingPages = Math.max(
          1,
          Math.ceil(remainingCount / pageSize)
        );

        return Math.min(page, remainingPages);
      });
    } catch (err) {
      window.alert(
        err.response?.data?.message ||
        "Failed to delete employee."
      );
    }
  };

  const getInitials = (firstName, lastName) =>
    `${firstName || ""} ${lastName || ""}`
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const formatStatus = (value) => {
    if (!value) return "Unknown";

    return value
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <div className="employees-page">
      <div className="employees-header">
        <div>
          <h1>Employees</h1>
          <p>Manage your team members and their information.</p>
        </div>

        <button
          className="employee-add-btn"
          onClick={() => navigate("/admin/employees/create")}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="employee-stats">
        <div className="employee-stat-card">
          <div className="employee-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <span>Active Employees</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon orange">
            <UserX size={21} />
          </div>
          <div>
            <span>Inactive Employees</span>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon purple">
            <Building2 size={21} />
          </div>
          <div>
            <span>Departments</span>
            <h2>{departments.length}</h2>
          </div>
        </div>
      </div>

      <div className="employees-table-card">
        <div className="employees-table-heading">
          <div>
            <h2>All Employees</h2>
            <span>{filteredEmployees.length} employees found</span>
          </div>
        </div>

        <div className="employee-toolbar">
          <div className="employee-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name, email or position..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="employee-filters">
            <div className="employee-filter">
              <Filter size={16} />
              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All Departments</option>
                {departments.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="employee-filter">
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="ON_LEAVE">On Leave</option>
                <option value="TERMINATED">Terminated</option>
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="employee-form-error">
            {error}
            <button onClick={fetchEmployees}>Try Again</button>
          </div>
        )}

        <div className="employees-table-wrapper">
          <table className="employees-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Position</th>
                <th>Department</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">
                    <div className="employee-empty">
                      Loading employees...
                    </div>
                  </td>
                </tr>
              ) : visibleEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="employee-person">
                      <div className="employee-avatar">
                        {getInitials(employee.firstName, employee.lastName)}
                      </div>
                      <div>
                        <strong>
                          {employee.firstName} {employee.lastName}
                        </strong>
                        <span>{employee.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="employee-position">
                      <BriefcaseBusiness size={15} />
                      {employee.positionName || "Not assigned"}
                    </div>
                  </td>

                  <td>{employee.departmentName || "Not assigned"}</td>

                  <td>
                    <div className="employee-date">
                      <CalendarDays size={15} />
                      {formatDate(employee.hireDate)}
                    </div>
                  </td>

                  <td>
                    <span
                      className={`employee-status ${
                        employee.status?.toLowerCase() || "unknown"
                      }`}
                    >
                      <span />
                      {formatStatus(employee.status)}
                    </span>
                  </td>

                  <td>
                    <div className="employee-action-group">
                      <button
                        className="employee-action-btn"
                        title="View employee"
                        onClick={() =>
                          navigate(`/admin/employees/${employee.id}`)
                        }
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        className="employee-action-btn"
                        title="Edit employee"
                        onClick={() =>
                          navigate(`/admin/employees/${employee.id}/edit`)
                        }
                      >
                        <Edit size={17} />
                      </button>

                      <button
                        className="employee-action-btn employee-delete-btn"
                        title="Delete employee"
                        onClick={() => handleDelete(employee.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && !error && visibleEmployees.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="employee-empty">
                      <Users size={30} />
                      <strong>No employees found</strong>
                      <span>Try changing your search or filters.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="employees-pagination">
          <span>
            Showing{" "}
            {filteredEmployees.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" - "}
            {Math.min(currentPage * pageSize, filteredEmployees.length)}
            {" of "}
            {filteredEmployees.length} employees
          </span>

          <div className="employee-page-controls">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Employees;
