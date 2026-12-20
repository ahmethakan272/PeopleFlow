
import "./CreatePayroll.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";

function CreatePayroll() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-payroll-main">
        <Topbar
          title="Create Payroll"
          subtitle="Prepare a new employee payroll record"
        />

        <div className="create-payroll-content">
          <div className="create-payroll-top-actions">
            <div className="payroll-breadcrumb">
              <Link to="/payrolls">Payroll</Link>
              <span>/</span>
              <strong>Create Payroll</strong>
            </div>

            <Link to="/payrolls" className="return-payroll-btn">
              <ArrowLeft size={16} />
              Return to Payroll
            </Link>
          </div>

          <div className="create-payroll-heading">
            <div>
              <h1>Create New Payroll</h1>
              <p>Enter employee salary and payment information.</p>
            </div>
            <span className="payroll-period-badge">New Record</span>
          </div>

          <form className="create-payroll-form">
            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Employee Information</h3>
                <p>Select the employee for this payroll record.</p>
              </div>

              <div className="payroll-form-grid">
                <div className="payroll-form-group full-width">
                  <label>Employee</label>
                  <select defaultValue="">
                    <option value="" disabled>Select employee</option>
                    <option>John Anderson - EMP001</option>
                    <option>Sarah Williams - EMP002</option>
                    <option>Michael Brown - EMP003</option>
                    <option>Emily Davis - EMP004</option>
                    <option>David Wilson - EMP005</option>
                  </select>
                </div>

                <div className="payroll-form-group">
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

                <div className="payroll-form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer"
                  />
                </div>
              </div>
            </section>

            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Payroll Period</h3>
                <p>Define the payment period and date.</p>
              </div>

              <div className="payroll-form-grid">
                <div className="payroll-form-group">
                  <label>Payroll Month</label>
                  <select defaultValue="">
                    <option value="" disabled>Select month</option>
                    <option>January</option>
                    <option>February</option>
                    <option>March</option>
                    <option>April</option>
                    <option>May</option>
                    <option>June</option>
                    <option>July</option>
                    <option>August</option>
                    <option>September</option>
                    <option>October</option>
                    <option>November</option>
                    <option>December</option>
                  </select>
                </div>

                <div className="payroll-form-group">
                  <label>Payroll Year</label>
                  <input type="number" placeholder="2026" />
                </div>

                <div className="payroll-form-group">
                  <label>Payment Date</label>
                  <input type="date" />
                </div>

                <div className="payroll-form-group">
                  <label>Payment Method</label>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select payment method
                    </option>
                    <option>Bank Transfer</option>
                    <option>Cash</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Salary Breakdown</h3>
                <p>Enter earnings and deductions for this period.</p>
              </div>

              <div className="payroll-form-grid">
                <div className="payroll-form-group">
                  <label>Base Salary ($)</label>
                  <input type="number" placeholder="5000" />
                </div>

                <div className="payroll-form-group">
                  <label>Bonus ($)</label>
                  <input type="number" placeholder="500" />
                </div>

                <div className="payroll-form-group">
                  <label>Overtime Pay ($)</label>
                  <input type="number" placeholder="200" />
                </div>

                <div className="payroll-form-group">
                  <label>Other Earnings ($)</label>
                  <input type="number" placeholder="0" />
                </div>

                <div className="payroll-form-group">
                  <label>Tax Deduction ($)</label>
                  <input type="number" placeholder="600" />
                </div>

                <div className="payroll-form-group">
                  <label>Insurance Deduction ($)</label>
                  <input type="number" placeholder="250" />
                </div>

                <div className="payroll-form-group">
                  <label>Other Deductions ($)</label>
                  <input type="number" placeholder="0" />
                </div>
              </div>
            </section>

            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Additional Notes</h3>
                <p>Add any relevant information about this payroll.</p>
              </div>

              <div className="payroll-form-group full-width">
                <label>Notes</label>
                <textarea
                  rows="4"
                  placeholder="Enter additional notes..."
                />
              </div>
            </section>

            <div className="create-payroll-actions">
              <Link
                to="/payrolls"
                className="payroll-cancel-btn"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="payroll-submit-btn"
              >
                Create Payroll
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreatePayroll;
