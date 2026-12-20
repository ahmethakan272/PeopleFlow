
import "./Departments.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  Building2,
  CheckCircle2,
  Users,
  DollarSign,
  Download,
  Ellipsis,
} from "lucide-react";

const departments = [
  { id: "DEP001", name: "Engineering", manager: "Michael Scott", employees: 65, budget: "$450,000", status: "Active" },
  { id: "DEP002", name: "Human Resources", manager: "Sarah Johnson", employees: 28, budget: "$180,000", status: "Active" },
  { id: "DEP003", name: "Marketing", manager: "David Miller", employees: 42, budget: "$320,000", status: "Active" },
  { id: "DEP004", name: "Finance", manager: "Emily Davis", employees: 35, budget: "$290,000", status: "Active" },
  { id: "DEP005", name: "Sales", manager: "Robert Wilson", employees: 58, budget: "$380,000", status: "Active" },
  { id: "DEP006", name: "Operations", manager: "Jessica Brown", employees: 20, budget: "$210,000", status: "Inactive" },
];

function Departments() {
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
                <h3>6</h3>
              </div>
            </div>

            <div className="department-stat-card">
              <div className="department-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Active Departments</span>
                <h3>5</h3>
              </div>
            </div>

            <div className="department-stat-card">
              <div className="department-stat-icon orange">
                <Users size={21} />
              </div>
              <div>
                <span>Total Employees</span>
                <h3>248</h3>
              </div>
            </div>

            <div className="department-stat-card">
              <div className="department-stat-icon purple">
                <DollarSign size={21} />
              </div>
              <div>
                <span>Total Budget</span>
                <h3>$1.83M</h3>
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
              />

              <select defaultValue="All Status">
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="department-table-wrapper">
              <table className="department-table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Manager</th>
                    <th>Employees</th>
                    <th>Annual Budget</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {departments.map((department) => (
                    <tr key={department.id}>
                      <td>
                        <div className="department-name-cell">
                          <div className="department-row-icon">
                            <Building2 size={18} />
                          </div>
                          <div>
                            <strong>{department.name}</strong>
                            <span>{department.id}</span>
                          </div>
                        </div>
                      </td>

                      <td>{department.manager}</td>
                      <td>{department.employees}</td>
                      <td>{department.budget}</td>

                      <td>
                        <span
                          className={`department-status ${
                            department.status === "Active"
                              ? "active"
                              : "inactive"
                          }`}
                        >
                          {department.status}
                        </span>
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
                  ))}
                </tbody>
              </table>
            </div>

            <div className="department-table-footer">
              <span>
                Showing 1 to 6 of 6 departments
              </span>

              <div>
                <button disabled>Previous</button>
                <button className="department-current-page">1</button>
                <button disabled>Next</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Departments;
