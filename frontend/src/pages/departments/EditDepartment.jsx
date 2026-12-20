
import "./EditDepartment.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function EditDepartment() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-department-main">
        <Topbar
          title="Edit Department"
          subtitle="Update department information"
        />

        <div className="edit-department-content">
          <div className="edit-department-top-actions">
            <div className="department-breadcrumb">
              <Link to="/departments">Departments</Link>
              <span>/</span>
              <span>Engineering</span>
              <span>/</span>
              <strong>Edit Department</strong>
            </div>

            <Link
              to="/departments"
              className="edit-department-back-button"
            >
              <ArrowLeft size={16} />
              Back to Departments
            </Link>
          </div>

          <div className="edit-department-heading">
            <div>
              <h1>Edit Department</h1>
              <p>Modify the department details below.</p>
            </div>
          </div>

          <form className="edit-department-form">
            <section className="edit-department-section">
              <div className="edit-section-heading">
                <h2>Department Information</h2>
                <p>Basic information about the department.</p>
              </div>

              <div className="edit-department-grid">
                <div className="edit-department-field">
                  <label>Department Name *</label>
                  <input type="text" defaultValue="Engineering" />
                </div>

                <div className="edit-department-field">
                  <label>Department Code *</label>
                  <input type="text" defaultValue="ENG" />
                </div>

                <div className="edit-department-field">
                  <label>Department Manager *</label>
                  <select defaultValue="john">
                    <option value="john">John Anderson</option>
                    <option value="sarah">Sarah Williams</option>
                    <option value="michael">Michael Brown</option>
                  </select>
                </div>

                <div className="edit-department-field">
                  <label>Status</label>
                  <select defaultValue="active">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="edit-department-field">
                  <label>Annual Budget ($)</label>
                  <input type="number" defaultValue="650000" />
                </div>

                <div className="edit-department-field">
                  <label>Established Date</label>
                  <input type="date" defaultValue="2020-01-15" />
                </div>

                <div className="edit-department-field full-width">
                  <label>Description</label>
                  <textarea
                    rows="5"
                    defaultValue="Responsible for software development, system architecture, technical infrastructure, and engineering operations."
                  />
                </div>
              </div>
            </section>

            <div className="edit-department-actions">
              <Link
                to="/departments/1"
                className="edit-cancel-button"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-save-button"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default EditDepartment;
