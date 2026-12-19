
import "../styles/CreateEvaluation.css";

function CreateEvaluation() {
  return (
    <div className="create-evaluation-layout">
      <aside className="create-evaluation-sidebar">
        <div className="create-evaluation-brand">PeopleFlow</div>

        <div className="create-evaluation-menu">
          <p>MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#">Leave Management</a>
          <a href="#">Payroll</a>
          <a className="active" href="#">Performance</a>
          <a href="#">Reports</a>
        </div>

        <div className="create-evaluation-sidebar-bottom">
          <a href="#">Settings</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      <main className="create-evaluation-main">
        <header className="create-evaluation-topbar">
          <div>
            <h2>Create Evaluation</h2>
            <p>Create a new employee performance review</p>
          </div>

          <div className="create-evaluation-user">
            <div className="create-evaluation-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="create-evaluation-content">
          <div className="create-evaluation-breadcrumb">
            <span>Performance</span> / Create Evaluation
          </div>

          <div className="create-evaluation-heading">
            <h1>New Performance Evaluation</h1>
            <p>Enter employee details and complete the evaluation criteria.</p>
          </div>

          <div className="create-evaluation-form">
            <div className="create-evaluation-form-section">
              <div className="create-evaluation-section-heading">
                <h2>Employee Information</h2>
                <p>Select the employee and define the review period.</p>
              </div>

              <div className="create-evaluation-fields">
                <div className="create-evaluation-field">
                  <label>Employee</label>
                  <select defaultValue="">
                    <option value="" disabled>Select employee</option>
                    <option>John Anderson</option>
                    <option>Sarah Williams</option>
                    <option>Michael Davis</option>
                    <option>Emma Wilson</option>
                  </select>
                </div>

                <div className="create-evaluation-field">
                  <label>Department</label>
                  <select defaultValue="">
                    <option value="" disabled>Select department</option>
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Marketing</option>
                    <option>Finance</option>
                    <option>Sales</option>
                  </select>
                </div>

                <div className="create-evaluation-field">
                  <label>Review Period</label>
                  <select defaultValue="">
                    <option value="" disabled>Select period</option>
                    <option>Q1 2026</option>
                    <option>Q2 2026</option>
                    <option>Q3 2026</option>
                    <option>Q4 2026</option>
                  </select>
                </div>

                <div className="create-evaluation-field">
                  <label>Evaluation Type</label>
                  <select defaultValue="Quarterly">
                    <option>Quarterly</option>
                    <option>Annual</option>
                    <option>Probation</option>
                    <option>Special Review</option>
                  </select>
                </div>

                <div className="create-evaluation-field">
                  <label>Reviewer</label>
                  <select defaultValue="">
                    <option value="" disabled>Select reviewer</option>
                    <option>Emily Johnson</option>
                    <option>Michael Brown</option>
                    <option>Admin User</option>
                  </select>
                </div>

                <div className="create-evaluation-field">
                  <label>Review Date</label>
                  <input type="date" />
                </div>
              </div>
            </div>

            <div className="create-evaluation-form-section">
              <div className="create-evaluation-section-heading">
                <h2>Performance Criteria</h2>
                <p>Rate each category on a scale from 1 to 5.</p>
              </div>

              <div className="create-evaluation-fields">
                {[
                  "Technical Skills",
                  "Communication",
                  "Teamwork",
                  "Time Management",
                  "Initiative",
                ].map((criterion) => (
                  <div className="create-evaluation-field" key={criterion}>
                    <label>{criterion}</label>
                    <select defaultValue="">
                      <option value="" disabled>Select score</option>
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

            <div className="create-evaluation-form-section">
              <div className="create-evaluation-section-heading">
                <h2>Evaluation Feedback</h2>
                <p>Provide detailed feedback about employee performance.</p>
              </div>

              <div className="create-evaluation-feedback-fields">
                <div className="create-evaluation-field">
                  <label>Strengths & Achievements</label>
                  <textarea
                    rows="4"
                    placeholder="Describe the employee's strengths and achievements..."
                  />
                </div>

                <div className="create-evaluation-field">
                  <label>Areas for Improvement</label>
                  <textarea
                    rows="4"
                    placeholder="Describe areas where the employee can improve..."
                  />
                </div>

                <div className="create-evaluation-field">
                  <label>Overall Reviewer Comments</label>
                  <textarea
                    rows="5"
                    placeholder="Write your overall evaluation comments..."
                  />
                </div>
              </div>
            </div>

            <div className="create-evaluation-form-actions">
              <button className="create-evaluation-cancel">Cancel</button>
              <button className="create-evaluation-save">Create Evaluation</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CreateEvaluation;
