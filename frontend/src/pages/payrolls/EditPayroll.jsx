
import "./EditPayroll.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function EditPayroll() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-payroll-main">
        <Topbar
          title="Edit Payroll"
          subtitle="Update employee payroll information"
        />

        <div className="edit-payroll-content">
          <div className="edit-payroll-top-actions">
            <div className="edit-payroll-breadcrumb">
              <Link to="/payrolls">Payroll</Link>
              <span>/</span>
              <Link to="/payrolls/1">Payroll Details</Link>
              <span>/</span>
              <strong>Edit Payroll</strong>
            </div>

            <Link
              to="/payrolls/1"
              className="edit-payroll-back-btn"
            >
              <ArrowLeft size={16} />
              Back to Payroll Details
            </Link>
          </div>

          <div className="edit-payroll-heading">
            <div>
              <h1>Edit Payroll Record</h1>
              <p>Update the salary and payment details below.</p>
            </div>
            <span className="edit-payroll-id">
              Payroll ID: PAY-2026-001
            </span>
          </div>

          <div className="edit-payroll-status">
            <div>
              <span className="status-indicator"></span>
              <div>
                <strong>Current Status: Paid</strong>
                <p>This payroll record has been paid.</p>
              </div>
            </div>
            <span className="paid-badge">Paid</span>
          </div>

          <form className="edit-payroll-form">
            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Employee Information</h3>
                <p>Employee details associated with this payroll.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
                  <label>Employee</label>
                  <select defaultValue="john">
                    <option value="john">John Anderson - EMP001</option>
                    <option value="sarah">Sarah Williams - EMP002</option>
                    <option value="michael">Michael Brown - EMP003</option>
                  </select>
                </div>

                <div className="edit-payroll-field">
                  <label>Department</label>
                  <select defaultValue="engineering">
                    <option value="engineering">Engineering</option>
                    <option value="hr">Human Resources</option>
                    <option value="marketing">Marketing</option>
                    <option value="finance">Finance</option>
                  </select>
                </div>

                <div className="edit-payroll-field">
                  <label>Position</label>
                  <input
                    type="text"
                    defaultValue="Senior Software Engineer"
                  />
                </div>
              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Payroll Period</h3>
                <p>Update the payroll period and payment details.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
                  <label>Payroll Month</label>
                  <select defaultValue="june">
                    <option value="january">January</option>
                    <option value="february">February</option>
                    <option value="march">March</option>
                    <option value="april">April</option>
                    <option value="may">May</option>
                    <option value="june">June</option>
                    <option value="july">July</option>
                    <option value="august">August</option>
                    <option value="september">September</option>
                    <option value="october">October</option>
                    <option value="november">November</option>
                    <option value="december">December</option>
                  </select>
                </div>

                <div className="edit-payroll-field">
                  <label>Payroll Year</label>
                  <input type="number" defaultValue="2026" />
                </div>

                <div className="edit-payroll-field">
                  <label>Payment Date</label>
                  <input type="date" defaultValue="2026-06-30" />
                </div>

                <div className="edit-payroll-field">
                  <label>Payment Method</label>
                  <select defaultValue="bank">
                    <option value="bank">Bank Transfer</option>
                    <option value="cash">Cash</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Salary Breakdown</h3>
                <p>Review and update earnings and deductions.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
                  <label>Base Salary ($)</label>
                  <input type="number" defaultValue="5000" />
                </div>

                <div className="edit-payroll-field">
                  <label>Bonus ($)</label>
                  <input type="number" defaultValue="500" />
                </div>

                <div className="edit-payroll-field">
                  <label>Overtime Pay ($)</label>
                  <input type="number" defaultValue="200" />
                </div>

                <div className="edit-payroll-field">
                  <label>Other Earnings ($)</label>
                  <input type="number" defaultValue="0" />
                </div>

                <div className="edit-payroll-field">
                  <label>Tax Deduction ($)</label>
                  <input type="number" defaultValue="600" />
                </div>

                <div className="edit-payroll-field">
                  <label>Insurance Deduction ($)</label>
                  <input type="number" defaultValue="250" />
                </div>

                <div className="edit-payroll-field">
                  <label>Other Deductions ($)</label>
                  <input type="number" defaultValue="0" />
                </div>
              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Payment Status</h3>
                <p>Update the current payment status.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
                  <label>Payroll Status</label>
                  <select defaultValue="paid">
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="edit-payroll-field">
                  <label>Transaction Reference</label>
                  <input
                    type="text"
                    defaultValue="TRX-2026-001245"
                  />
                </div>
              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Additional Notes</h3>
                <p>Optional information about this payroll record.</p>
              </div>

              <div className="edit-payroll-field">
                <label>Notes</label>
                <textarea
                  rows="4"
                  defaultValue="June 2026 monthly salary payment."
                />
              </div>
            </section>

            <div className="edit-payroll-actions">
              <Link
                to="/payrolls/1"
                className="edit-payroll-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-payroll-save"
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

export default EditPayroll;
