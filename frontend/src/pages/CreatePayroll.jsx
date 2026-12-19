
import "../styles/CreatePayroll.css";

function CreatePayroll() {
  return (
    <div className="create-payroll-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>PeopleFlow</h2>
          <span>HR Management</span>
        </div>

        <nav className="sidebar-menu">
          <p className="sidebar-label">MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#">Leave Requests</a>
          <a className="active" href="#">Payroll</a>
          <a href="#">Performance</a>

          <p className="sidebar-label">MANAGEMENT</p>
          <a href="#">Users</a>
          <a href="#">Reports</a>
          <a href="#">Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="create-payroll-main">
        <header className="topbar">
          <div>
            <h2>Create Payroll</h2>
            <p>Prepare a new employee payroll record</p>
          </div>
          <div className="topbar-profile">
            <span>John Doe</span>
            <div className="user-avatar">JD</div>
          </div>
        </header>

        <div className="create-payroll-content">
          <div className="payroll-breadcrumb">
            <span>Payroll</span>
            <span>/</span>
            <strong>Create Payroll</strong>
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
                  <input type="text" placeholder="e.g. Software Engineer" />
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
                    <option value="" disabled>Select payment method</option>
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
                <textarea rows="4" placeholder="Enter additional notes..." />
              </div>
            </section>

            <div className="create-payroll-actions">
              <button type="button" className="payroll-cancel-btn">
                Cancel
              </button>
              <button type="submit" className="payroll-submit-btn">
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
