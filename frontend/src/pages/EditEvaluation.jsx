
import "../styles/EditEvaluation.css";

function EditEvaluation() {
  const criteria = [
    "Technical Skills",
    "Communication",
    "Teamwork",
    "Time Management",
    "Initiative",
  ];

  return (
    <div className="edit-evaluation-layout">
      <aside className="edit-evaluation-sidebar">
        <div className="edit-evaluation-brand">PeopleFlow</div>

        <div className="edit-evaluation-menu">
          <p>MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#">Leave Management</a>
          <a href="#">Payroll</a>
          <a className="active" href="#">Performance</a>
          <a href="#">Reports</a>
        </div>

        <div className="edit-evaluation-sidebar-bottom">
          <a href="#">Settings</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      <main className="edit-evaluation-main">
        <header className="edit-evaluation-topbar">
          <div>
            <h2>Edit Evaluation</h2>
            <p>Update employee performance evaluation details</p>
          </div>

          <div className="edit-evaluation-user">
            <div className="edit-evaluation-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="edit-evaluation-content">
          <div className="edit-evaluation-breadcrumb">
            <span>Performance</span> / Edit Evaluation
          </div>

          <div className="edit-evaluation-heading">
            <div>
              <h1>Edit Performance Evaluation</h1>
              <p>Evaluation ID: EVAL-2026-001</p>
            </div>
            <span className="edit-evaluation-status">Completed</span>
          </div>

          <div className="edit-evaluation-form">
            <div className="edit-evaluation-form-section">
              <div className="edit-evaluation-section-heading">
                <h2>Employee Information</h2>
                <p>Update employee and review period information.</p>
              </div>

              <div className="edit-evaluation-fields">
                <div className="edit-evaluation-field">
                  <label>Employee</label>
                  <select defaultValue="John Anderson">
                    <option>John Anderson</option>
                    <option>Sarah Williams</option>
                    <option>Michael Davis</option>
                    <option>Emma Wilson</option>
                  </select>
                </div>

                <div className="edit-evaluation-field">
                  <label>Department</label>
                  <select defaultValue="Engineering">
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Marketing</option>
                    <option>Finance</option>
                    <option>Sales</option>
                  </select>
                </div>

                <div className="edit-evaluation-field">
                  <label>Review Period</label>
                  <select defaultValue="Q4 2026">
                    <option>Q1 2026</option>
                    <option>Q2 2026</option>
                    <option>Q3 2026</option>
                    <option>Q4 2026</option>
                  </select>
                </div>

                <div className="edit-evaluation-field">
                  <label>Evaluation Type</label>
                  <select defaultValue="Quarterly">
                    <option>Quarterly</option>
                    <option>Annual</option>
                    <option>Probation</option>
                    <option>Special Review</option>
                  </select>
                </div>

                <div className="edit-evaluation-field">
                  <label>Reviewer</label>
                  <select defaultValue="Emily Johnson">
                    <option>Emily Johnson</option>
                    <option>Michael Brown</option>
                    <option>Admin User</option>
                  </select>
                </div>

                <div className="edit-evaluation-field">
                  <label>Review Date</label>
                  <input type="date" defaultValue="2026-12-15" />
                </div>

                <div className="edit-evaluation-field">
                  <label>Status</label>
                  <select defaultValue="Completed">
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Draft</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="edit-evaluation-form-section">
              <div className="edit-evaluation-section-heading">
                <h2>Performance Criteria</h2>
                <p>Update scores for each performance category.</p>
              </div>

              <div className="edit-evaluation-fields">
                {criteria.map((criterion, index) => (
                  <div className="edit-evaluation-field" key={criterion}>
                    <label>{criterion}</label>
                    <select defaultValue={index === 0 || index === 2 ? "5" : "4"}>
                      <option value="1">1 - Needs Improvement</option>
                      <option value="2">2 - Below Expectations</option>
                      <option value="3">3 - Meets Expectations</option>
                      <option value="4">4 - Exceeds Expectations</option>
                      <option value="5">5 - Outstanding</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="edit-evaluation-form-section">
              <div className="edit-evaluation-section-heading">
                <h2>Evaluation Feedback</h2>
                <p>Update reviewer feedback and development notes.</p>
              </div>

              <div className="edit-evaluation-feedback-fields">
                <div className="edit-evaluation-field">
                  <label>Strengths & Achievements</label>
                  <textarea
                    rows="4"
                    defaultValue="Excellent technical problem-solving abilities. Consistently delivers high-quality work and supports team members."
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Areas for Improvement</label>
                  <textarea
                    rows="4"
                    defaultValue="Continue developing leadership skills and improve task prioritization."
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Overall Reviewer Comments</label>
                  <textarea
                    rows="5"
                    defaultValue="John has demonstrated excellent performance throughout this quarter. His technical contributions and collaboration have made a positive impact on the team."
                  />
                </div>
              </div>
            </div>

            <div className="edit-evaluation-actions">
              <button className="edit-evaluation-cancel">Cancel</button>
              <button className="edit-evaluation-save">Save Changes</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default EditEvaluation;
