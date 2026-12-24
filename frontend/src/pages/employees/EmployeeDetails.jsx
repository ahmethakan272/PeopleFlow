import { useEffect, useState } from "react";
import "./EmployeeDetails.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft, Trash2 } from "lucide-react";
import api from "../../api/axios";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const storedRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  const roles = Array.isArray(storedRoles) ? storedRoles : [storedRoles];

  const backPath = roles.includes("MANAGER")
    ? "/manager/employees"
    : "/employees";

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await api.get(`/employees/${id}`);
        setEmployee(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Employee information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      await api.delete(`/employees/${id}`);
      alert("Employee deleted successfully.");
      navigate(backPath);
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Employee could not be deleted."
      );
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const genderLabels = {
    MALE: "Male",
    FEMALE: "Female",
    OTHER: "Other",
    NOT_SPECIFIED: "Not specified",
  };

  const statusLabels = {
    ACTIVE: "Active",
    INACTIVE: "Inactive",
    ON_LEAVE: "On Leave",
    TERMINATED: "Terminated",
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Topbar
            title="Employee Details"
            subtitle="View employee profile and employment information."
          />
          <section className="dashboard-content">
            <p>Loading employee information...</p>
          </section>
        </main>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Topbar
            title="Employee Details"
            subtitle="View employee profile and employment information."
          />
          <section className="dashboard-content">
            <p>{error || "Employee not found."}</p>
            <Link to={backPath} className="back-employees-button">
              <ArrowLeft size={16} />
              Back to Employees
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const fullName = `${employee.firstName} ${employee.lastName}`;
  const initials = `${employee.firstName?.[0] || ""}${employee.lastName?.[0] || ""}`;

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Employee Details"
          subtitle="View employee profile and employment information."
        />

        <section className="dashboard-content">
          <div className="details-top-actions">
            <div className="details-breadcrumb">
              <Link to={backPath}>Employees</Link>
              <span>/</span>
              <strong>{fullName}</strong>
            </div>

            <Link to={backPath} className="back-employees-button">
              <ArrowLeft size={16} />
              Back to Employees
            </Link>
          </div>

          <div className="employee-profile-card">
            <div className="employee-profile-main">
              <div className="employee-profile-avatar">
                {initials}
              </div>

              <div>
                <h2>{fullName}</h2>
                <p>
                  {employee.position || "Not specified"} ·{" "}
                  {employee.departmentName || "No Department"}
                </p>

                <span className="employee-detail-status">
                  {statusLabels[employee.status] || employee.status}
                </span>
              </div>
            </div>

            <div className="employee-profile-actions">
              <a
                href={`mailto:${employee.email}`}
                className="detail-secondary-button"
              >
                Send Email
              </a>

              {(roles.includes("ADMIN") || roles.includes("HR")) && (
                <Link
                  to={`/employees/${employee.id}/edit`}
                  className="detail-primary-button"
                >
                  Edit Employee
                </Link>
              )}
            </div>
          </div>

          <div className="employee-detail-stats">
            <div className="detail-stat-card">
              <span>Employee ID</span>
              <h3>{employee.employeeNumber || employee.id}</h3>
            </div>

            <div className="detail-stat-card">
              <span>Department</span>
              <h3>{employee.departmentName || "Unassigned"}</h3>
            </div>

            <div className="detail-stat-card">
              <span>Hire Date</span>
              <h3>{formatDate(employee.hireDate)}</h3>
            </div>

            <div className="detail-stat-card">
              <span>Employee Status</span>
              <h3>{statusLabels[employee.status] || employee.status}</h3>
            </div>
          </div>

          <div className="employee-details-grid">
            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Personal Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Full Name</span>
                  <strong>{fullName}</strong>
                </div>

                <div>
                  <span>National ID</span>
                  <strong>{employee.nationalId || "Not available"}</strong>
                </div>

                <div>
                  <span>Gender</span>
                  <strong>
                    {genderLabels[employee.gender] || employee.gender || "Not available"}
                  </strong>
                </div>

                <div>
                  <span>Employee Number</span>
                  <strong>{employee.employeeNumber || "Not available"}</strong>
                </div>
              </div>
            </div>

            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Contact Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Email Address</span>
                  <strong>{employee.email || "Not available"}</strong>
                </div>

                <div>
                  <span>Phone Number</span>
                  <strong>{employee.phoneNumber || "Not available"}</strong>
                </div>

                <div>
                  <span>Address</span>
                  <strong>{employee.address || "Not available"}</strong>
                </div>
              </div>
            </div>

            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Employment Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Position</span>
                  <strong>{employee.position || "Not available"}</strong>
                </div>

                <div>
                  <span>Department</span>
                  <strong>{employee.departmentName || "Unassigned"}</strong>
                </div>

                <div>
                  <span>Hire Date</span>
                  <strong>{formatDate(employee.hireDate)}</strong>
                </div>

                <div>
                  <span>Termination Date</span>
                  <strong>{formatDate(employee.terminationDate)}</strong>
                </div>

                <div>
                  <span>Employment Status</span>
                  <strong className="detail-active-text">
                    {statusLabels[employee.status] || employee.status || "Not available"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="employee-detail-panel">
              <div className="detail-panel-heading">
                <h3>Account Information</h3>
              </div>

              <div className="detail-information-list">
                <div>
                  <span>Linked User ID</span>
                  <strong>{employee.userId ?? "No linked user"}</strong>
                </div>

                <div>
                  <span>Username</span>
                  <strong>{employee.username || "No linked user"}</strong>
                </div>

                <div>
                  <span>Created At</span>
                  <strong>{formatDate(employee.createdAt)}</strong>
                </div>

                <div>
                  <span>Last Updated</span>
                  <strong>{formatDate(employee.updatedAt)}</strong>
                </div>
              </div>
            </div>
          </div>

          {roles.includes("ADMIN") && (
            <div className="employee-details-bottom-actions">
              <button
                type="button"
                className="employee-delete-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                <Trash2 size={16} />
                {deleting ? "Deleting..." : "Delete Employee"}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default EmployeeDetails;
