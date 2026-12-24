import "./DepartmentDetails.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  ArrowLeft,
  Building2,
  Download,
  Users,
  UserRound,
  Wallet,
  CalendarDays,
  Pencil,
  ArrowRight,
  Trash2,
} from "lucide-react";
import {
  getDepartmentById,
  deleteDepartment,
} from "../../api/departmentApi";
import api from "../../api/axios";

function DepartmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [employeesError, setEmployeesError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 10;

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getDepartmentById(id);
        setDepartment(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Department information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setEmployeesLoading(true);
        setEmployeesError("");

        const response = await api.get(`/employees/department/${id}`);
        setEmployees(response.data);
        setCurrentPage(1);
      } catch (err) {
        setEmployeesError(
          err.response?.data?.message ||
          "Employee information could not be loaded."
        );
      } finally {
        setEmployeesLoading(false);
      }
    };

    fetchEmployees();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    try {
      await deleteDepartment(id);
      alert("Department deleted successfully.");
      navigate("/departments");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Department could not be deleted."
      );
    }
  };

  // Employee pagination
  const totalPages = Math.ceil(employees.length / employeesPerPage);
  const startIndex = (currentPage - 1) * employeesPerPage;

  const paginatedEmployees = employees.slice(
    startIndex,
    startIndex + employeesPerPage
  );

  const startItem = employees.length === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(
    startIndex + employeesPerPage,
    employees.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Topbar title="Department Details" />
          <section className="dashboard-content">
            <p>Loading department information...</p>
          </section>
        </main>
      </div>
    );
  }

  if (error || !department) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Topbar title="Department Details" />
          <section className="dashboard-content">
            <p>{error || "Department not found."}</p>
            <Link to="/departments">Back to Departments</Link>
          </section>
        </main>
      </div>
    );
  }

  const managerName = department.managerName || "Not assigned";

  const createdDate = department.createdAt
    ? new Date(department.createdAt).toLocaleDateString()
    : "—";

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Department Details"
          subtitle="View department information and employees."
        />

        <section className="dashboard-content">
          <div className="department-details-top-actions">
            <div className="department-details-breadcrumb">
              <Link to="/departments">Departments</Link>
              <span>/</span>
              <strong>{department.name}</strong>
            </div>

            <Link
              to="/departments"
              className="department-details-back-button"
            >
              <ArrowLeft size={16} />
              Back to Departments
            </Link>
          </div>

          <div className="department-profile-card">
            <div className="department-profile-main">
              <div className="department-profile-icon">
                <Building2 size={26} />
              </div>
              <div>
                <h2>{department.name}</h2>
                <p>Department ID: {department.id}</p>
                <span className="department-detail-status">
                  Active Department
                </span>
              </div>
            </div>

            <div className="department-profile-actions">
              <button className="department-detail-secondary">
                <Download size={16} />
                Export
              </button>

              <Link
                to={`/departments/${id}/edit`}
                className="department-detail-primary"
              >
                <Pencil size={16} />
                Edit Department
              </Link>
            </div>
          </div>

          <div className="department-detail-stats">
            <div className="department-detail-stat">
              <div className="department-detail-stat-icon blue">
                <Users size={20} />
              </div>
              <span>Total Employees</span>
              <h3>
                {employeesLoading
                  ? "..."
                  : employeesError
                    ? "—"
                    : employees.length}
              </h3>
              <p>
                {employeesError
                  ? "Employee count unavailable"
                  : "Employees in this department"}
              </p>
            </div>

            <div className="department-detail-stat">
              <div className="department-detail-stat-icon purple">
                <UserRound size={20} />
              </div>
              <span>Department Manager</span>
              <h3>{managerName}</h3>
              <p>Department Head</p>
            </div>

            <div className="department-detail-stat">
              <div className="department-detail-stat-icon green">
                <Wallet size={20} />
              </div>
              <span>Annual Budget</span>
              <h3>—</h3>
              <p>Not provided by backend</p>
            </div>

            <div className="department-detail-stat">
              <div className="department-detail-stat-icon orange">
                <CalendarDays size={20} />
              </div>
              <span>Established Date</span>
              <h3>{createdDate}</h3>
              <p>Department creation</p>
            </div>
          </div>

          <div className="department-details-grid">
            <div className="department-detail-panel">
              <div className="department-detail-panel-heading">
                <h3>Department Information</h3>
              </div>

              <div className="department-information-list">
                <div>
                  <span>Department Name</span>
                  <strong>{department.name}</strong>
                </div>
                <div>
                  <span>Department ID</span>
                  <strong>{department.id}</strong>
                </div>
                <div>
                  <span>Department Manager</span>
                  <strong>{managerName}</strong>
                </div>
                <div>
                  <span>Created At</span>
                  <strong>{createdDate}</strong>
                </div>
                <div>
                  <span>Updated At</span>
                  <strong>
                    {department.updatedAt
                      ? new Date(
                        department.updatedAt
                      ).toLocaleDateString()
                      : "—"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="department-detail-panel">
              <div className="department-detail-panel-heading">
                <h3>Department Description</h3>
              </div>

              <p className="department-description">
                {department.description || "No description provided."}
              </p>

              <div className="department-manager-card">
                <div className="department-manager-avatar">
                  {department.managerName
                    ? department.managerName
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                    : "—"}
                </div>
                <div>
                  <span>Department Manager</span>
                  <strong>{managerName}</strong>
                  <p>Department Head</p>
                </div>
              </div>
            </div>
          </div>

          <div className="department-employees-panel">
            <div className="department-detail-panel-heading">
              <div>
                <h3>Department Employees</h3>
                <p>
                  {employeesLoading
                    ? "Loading employees..."
                    : employeesError
                      ? employeesError
                      : `${employees.length} employee(s) in this department`}
                </p>
              </div>

              <Link to="/employees" className="department-view-all">
                View All
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="department-employees-list">
              {employeesLoading ? (
                <p>Loading employee list...</p>
              ) : employeesError ? (
                <p>{employeesError}</p>
              ) : employees.length === 0 ? (
                <p>No employees assigned to this department.</p>
              ) : (
                paginatedEmployees.map((employee) => (
                  <div
                    className="department-employee-item"
                    key={employee.id}
                  >
                    <div>
                      <strong>
                        {employee.firstName} {employee.lastName}
                      </strong>
                      <p>
                        {employee.position || "Position not specified"}
                      </p>
                    </div>

                    <Link to={`/employees/${employee.id}`}>
                      View Details
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                ))
              )}
            </div>

            {!employeesLoading &&
              !employeesError &&
              employees.length > 0 && (
                <div className="department-employee-pagination">
                  <span>
                    Showing {startItem}-{endItem} of {employees.length} employees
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

          {JSON.parse(localStorage.getItem("roles") || "[]").includes("ADMIN") && (
            <div className="department-details-bottom-actions">
              <button
                type="button"
                className="department-delete-button"
                onClick={handleDelete}
              >
                <Trash2 size={16} />
                Delete Department
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default DepartmentDetails;
