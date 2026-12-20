
import "./EditEvaluation.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function EditEvaluation() {
  const criteria = [
    "Technical Skills",
    "Communication",
    "Teamwork",
    "Time Management",
    "Initiative",
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-evaluation-main">
        <Topbar
          title="Edit Evaluation"
          subtitle="Update employee performance evaluation details"
        />

        <section className="edit-evaluation-content">
          <div className="edit-evaluation-top-actions">
            <div className="edit-evaluation-breadcrumb">
              <Link to="/performance">Performance Evaluations</Link>
              <span>/</span>
              <Link to="/performance/1">Evaluation Details</Link>
              <span>/</span>
              <strong>Edit Evaluation</strong>
            </div>

            <Link
              to="/performance/1"
              className="edit-evaluation-back-btn"
            >
              <ArrowLeft size={16} />
              Back to Performance Details
            </Link>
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
                  <div
                    className="edit-evaluation-field"
                    key={criterion}
                  >
                    <label>{criterion}</label>
                    <select
                      defaultValue={
                        index === 0 || index === 2 ? "5" : "4"
                      }
                    >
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
              <Link
                to="/performance/1"
                className="edit-evaluation-cancel"
              >
                Cancel
              </Link>

              <button
                type="button"
                className="edit-evaluation-save"
              >
                Save Changes
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default EditEvaluation;
