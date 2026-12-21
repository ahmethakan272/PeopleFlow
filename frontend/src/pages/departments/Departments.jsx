
import "./Departments.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  Building2,
  CheckCircle2,
  Users,
  UserRound,
  Download,
} from "lucide-react";
import { getDepartments } from "../../api/departmentApi";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        const response = await getDepartments();
        setDepartments(response.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Departments could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  const filteredDepartments = departments.filter((department) =>
    department.name?.toLowerCase().includes(search.toLowerCase())
  );

  const departmentsWithManager = departments.filter(
    (department) => department.managerId != null
  ).length;

  const departmentsWithDescription = departments.filter(
    (department) => department.description?.trim()
  ).length;

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Departments"
          subtitle="Manage company departments and their information."
        />

        <section className="dashboard-content">
          <div className="department-page-heading">
            <div>
              <h2>Department Directory</h2>
              <p>
                View and manage all departments in your organization.
              </p>
            </div>

            <Link
              to="/departments/new"
              className="department-add-button"
            >
              + Add Department
            </Link>
          </div>

          <div className="department-stats">
            <div className="department-stat-card">
              <div className="department-stat-icon blue">
                <Building2 size={21} />
              </div>
              <div>
                <span>Total Departments</span>
                <h3>{departments.length}</h3>
              </div>
            </div>

            <div className="department-stat-card">
              <div className="department-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>With Description</span>
                <h3>{departmentsWithDescription}</h3>
              </div>
            </div>

            <div className="department-stat-card">
              <div className="department-stat-icon orange">
                <Users size={21} />
              </div>
              <div>
                <span>Without Description</span>
                <h3>
                  {departments.length - departmentsWithDescription}
                </h3>
              </div>
            </div>

            <div className="department-stat-card">
              <div className="department-stat-icon purple">
                <UserRound size={21} />
              </div>
              <div>
                <span>Assigned Managers</span>
                <h3>{departmentsWithManager}</h3>
              </div>
            </div>
          </div>

          <div className="department-table-panel">
            <div className="department-table-heading">
              <div>
                <h3>All Departments</h3>
                <p>A list of all company departments.</p>
              </div>

              <button
                type="button"
                className="department-export-button"
              >
                <Download size={15} />
                Export
              </button>
            </div>

            <div className="department-filters">
              <input
                type="text"
                placeholder="Search departments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="department-table-wrapper">
              <table className="department-table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Manager</th>
                    <th>Description</th>
                    <th>Created At</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5">Loading departments...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="5">{error}</td>
                    </tr>
                  ) : filteredDepartments.length === 0 ? (
                    <tr>
                      <td colSpan="5">
                        {search
                          ? "No matching departments found."
                          : "No departments have been added yet."}
                      </td>
                    </tr>
                  ) : (
                    filteredDepartments.map((department) => (
                      <tr key={department.id}>
                        <td>
                          <div className="department-name-cell">
                            <div className="department-row-icon">
                              <Building2 size={18} />
                            </div>
                            <div>
                              <strong>{department.name}</strong>
                              <span>DEP{String(department.id).padStart(3, "0")}</span>
                            </div>
                          </div>
                        </td>

                        <td>
                          {department.managerName || "Not assigned"}
                        </td>

                        <td>
                          {department.description || "—"}
                        </td>

                        <td>
                          {department.createdAt
                            ? new Date(
                                department.createdAt
                              ).toLocaleDateString()
                            : "—"}
                        </td>

                        <td>
                          <Link
                            to={`/departments/${department.id}`}
                            className="department-action-button"
                            aria-label={`View ${department.name} details`}
                            title="View department details"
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

            <div className="department-table-footer">
              <span>
                Showing {filteredDepartments.length} of {departments.length} departments
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Departments;
