
import "../employees/Employees.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";

function ManagerEmployees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 10;

  useEffect(() => {
    const fetchDepartmentEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/employees/manager");

        setEmployees(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Department employees could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDepartmentEmployees();
  }, []);

  const getFullName = (employee) =>
    `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

  const getInitials = (employee) =>
    `${employee.firstName?.[0] || ""}${employee.lastName?.[0] || ""}`.toUpperCase();

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const fullName = getFullName(employee).toLowerCase();
      const email = (employee.email || "").toLowerCase();
      const employeeId = String(employee.employeeNumber || "").toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        email.includes(search.toLowerCase()) ||
        employeeId.includes(search.toLowerCase()) ||
        String(employee.id).includes(search);

      const matchesStatus =
        statusFilter === "all" ||
        employee.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [employees, search, statusFilter]);

  const activeCount = employees.filter(
    (employee) => employee.status === "ACTIVE"
  ).length;

  const onLeaveCount = employees.filter(
    (employee) => employee.status === "ON_LEAVE"
  ).length;

  const inactiveCount = employees.filter(
    (employee) => employee.status === "INACTIVE"
  ).length;

  const getStatusLabel = (status) => {
    const labels = {
      ACTIVE: "Active",
      INACTIVE: "Inactive",
      ON_LEAVE: "On Leave",
      TERMINATED: "Terminated",
    };

    return labels[status] || status || "Unknown";
  };

  const getStatusClass = (status) => {
    const classes = {
      ACTIVE: "active",
      INACTIVE: "inactive",
      ON_LEAVE: "on-leave",
      TERMINATED: "terminated",
    };

    return classes[status] || "inactive";
  };

  const totalPages = Math.ceil(
    filteredEmployees.length / employeesPerPage
  );

  const startIndex = (currentPage - 1) * employeesPerPage;

  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + employeesPerPage
  );

  const startItem =
    filteredEmployees.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + employeesPerPage,
    filteredEmployees.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="My Department"
          subtitle="View employees in your department."
        />

        <section className="dashboard-content">
          <div className="employee-summary">
            <div>
              <h2>My Department</h2>
              <p>Employees in your department.</p>
            </div>
          </div>

          <div className="employee-stats">
            <div className="employee-stat-card">
              <p>Total Employees</p>
              <h2>{employees.length}</h2>
              <span>In your department</span>
            </div>

            <div className="employee-stat-card">
              <p>Active Employees</p>
              <h2>{activeCount}</h2>
              <span>Currently working</span>
            </div>

            <div className="employee-stat-card">
              <p>On Leave</p>
              <h2>{onLeaveCount}</h2>
              <span>Currently on leave</span>
            </div>

            <div className="employee-stat-card">
              <p>Inactive Employees</p>
              <h2>{inactiveCount}</h2>
              <span>Not currently active</span>
            </div>
          </div>

          <div className="employee-table-panel">
            <div className="employee-table-header">
              <div>
                <h3>Department Employees</h3>
                <p>Browse employees in your department.</p>
              </div>
            </div>

            <div className="employee-filters">
              <input
                type="text"
                placeholder="Search by name, email or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="ON_LEAVE">On Leave</option>
                <option value="INACTIVE">Inactive</option>
                <option value="TERMINATED">Terminated</option>
              </select>
            </div>

            <div className="employee-table-wrapper">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMPLOYEE ID</th>
                    <th>DEPARTMENT</th>
                    <th>POSITION</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6">Loading employees...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="6">{error}</td>
                    </tr>
                  ) : filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="6">No employees found.</td>
                    </tr>
                  ) : (
                    paginatedEmployees.map((employee) => (
                      <tr key={employee.id}>
                        <td>
                          <div className="employee-person">
                            <div className="employee-avatar">
                              {getInitials(employee)}
                            </div>
                            <div>
                              <strong>{getFullName(employee)}</strong>
                              <span>{employee.email}</span>
                            </div>
                          </div>
                        </td>

                        <td>{employee.employeeNumber}</td>
                        <td>{employee.departmentName || "Unassigned"}</td>
                        <td>{employee.position}</td>

                        <td>
                          <span
                            className={`employee-status ${getStatusClass(employee.status)}`}
                          >
                            {getStatusLabel(employee.status)}
                          </span>
                        </td>

                        <td>
                          <Link
                            to={`/employees/${employee.id}`}
                            className="employee-action-button"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {!loading && !error && filteredEmployees.length > 0 && (
              <div className="employee-pagination">
                <span>
                  Showing {startItem}-{endItem} of {filteredEmployees.length} employees
                </span>

                <div className="pagination-controls">
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      type="button"
                      className={currentPage === page ? "active" : ""}
                      onClick={() => goToPage(page)}
                    >
                      {page}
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

export default ManagerEmployees;
