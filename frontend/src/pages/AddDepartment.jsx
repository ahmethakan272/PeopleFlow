
import "../styles/AddDepartment.css";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function AddDepartment() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Add Department"
          subtitle="Create a new department in your organization."
        />

        <section className="dashboard-content">
          <div className="add-department-breadcrumb">
            <span>Departments</span>
            <span>/</span>
            <strong>Add Department</strong>
          </div>

          <div className="add-department-heading">
            <h2>Create New Department</h2>
            <p>
              Enter the details below to add a new company department.
            </p>
          </div>

          <form className="add-department-form">
            <div className="add-department-section">
              <div className="add-department-section-heading">
                <div className="add-department-icon">▤</div>
                <div>
                  <h3>Department Information</h3>
                  <p>Basic information about the department.</p>
                </div>
              </div>

              <div className="add-department-grid">
                <div className="add-department-field">
                  <label>Department Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Engineering"
                  />
                </div>

                <div className="add-department-field">
                  <label>Department Code *</label>
                  <input
                    type="text"
                    placeholder="e.g. DEP007"
                  />
                </div>

                <div className="add-department-field">
                  <label>Department Manager</label>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a manager
                    </option>
                    <option>Michael Scott</option>
                    <option>Sarah Johnson</option>
                    <option>David Miller</option>
                    <option>Emily Davis</option>
                  </select>
                </div>

                <div className="add-department-field">
                  <label>Department Status</label>
                  <select defaultValue="Active">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <div className="add-department-field">
                  <label>Annual Budget ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 250000"
                  />
                </div>

                <div className="add-department-field">
                  <label>Established Date</label>
                  <input type="date" />
                </div>

                <div className="add-department-field full-width">
                  <label>Department Description</label>
                  <textarea
                    rows="4"
                    placeholder="Write a short description about this department..."
                  />
                </div>
              </div>
            </div>

            <div className="add-department-actions">
              <Link
                to="/departments"
                className="add-department-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="add-department-save"
              >
                Create Department
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddDepartment;
