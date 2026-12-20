
import "./CreateEvaluation.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function CreateEvaluation() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-evaluation-main">
        <Topbar
          title="Create Evaluation"
          subtitle="Create a new employee performance review"
        />

        <section className="create-evaluation-content">
          <div className="create-evaluation-top-actions">
            <div className="create-evaluation-breadcrumb">
              <Link to="/performance">Performance Evaluations</Link>
              <span>/</span>
              <strong>Create Evaluation</strong>
            </div>

            <Link
              to="/performance"
              className="create-evaluation-back-btn"
            >
              <ArrowLeft size={16} />
              Back to Performance Evaluations
            </Link>
          </div>

          <div className="create-evaluation-heading">
            <h1>New Performance Evaluation</h1>
            <p>
              Enter employee details and complete the evaluation criteria.
            </p>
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
                  <div
                    className="create-evaluation-field"
                    key={criterion}
                  >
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
                <p>
                  Provide detailed feedback about employee performance.
                </p>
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
              <Link
                to="/performance"
                className="create-evaluation-cancel"
              >
                Cancel
              </Link>

              <button
                type="button"
                className="create-evaluation-save"
              >
                Create Evaluation
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CreateEvaluation;
