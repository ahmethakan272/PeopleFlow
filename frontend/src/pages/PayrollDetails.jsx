
import "../styles/PayrollDetails.css";

function PayrollDetails() {
  return (
    <div className="payroll-details-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <h2>PeopleFlow</h2>
        </div>

        <div className="sidebar-section-title">MAIN MENU</div>
        <nav className="sidebar-menu">
          <a href="#" className="sidebar-link">▦ <span>Dashboard</span></a>
          <a href="#" className="sidebar-link">♙ <span>Employees</span></a>
          <a href="#" className="sidebar-link">▤ <span>Departments</span></a>
          <a href="#" className="sidebar-link">▣ <span>Leave Requests</span></a>
          <a href="#" className="sidebar-link active">＄ <span>Payroll</span></a>
          <a href="#" className="sidebar-link">☆ <span>Performance</span></a>
          <a href="#" className="sidebar-link">▥ <span>Reports</span></a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#" className="sidebar-link">⚙ <span>Settings</span></a>
          <a href="#" className="sidebar-link">↪ <span>Logout</span></a>
        </div>
      </aside>

      <main className="payroll-details-main">
        <header className="topbar">
          <div>
            <h3>Payroll Management</h3>
            <p>Payroll Details</p>
          </div>
          <div className="topbar-profile">
            <div className="notification-icon">♧</div>
            <div className="profile-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="payroll-details-content">
          <div className="payroll-details-breadcrumb">
            <span>Payroll</span>
            <span>/</span>
            <strong>Payroll Details</strong>
          </div>

          <div className="payroll-details-heading">
            <div>
              <h1>Payroll Details</h1>
              <p>Review complete salary and payment information.</p>
            </div>
            <div className="payroll-details-actions">
              <button className="payroll-details-secondary-btn">↓ Download Payslip</button>
              <button className="payroll-details-primary-btn">Edit Payroll</button>
            </div>
          </div>

          <div className="payroll-details-status-card">
            <div>
              <span className="payroll-details-status-label">PAYMENT STATUS</span>
              <h2><span className="payroll-details-status-dot"></span> Paid Successfully</h2>
              <p>Payment was completed on December 1, 2026.</p>
            </div>
            <div className="payroll-details-period">
              <span>Payroll Period</span>
              <strong>December 2026</strong>
              <small>PAY-2026-001</small>
            </div>
          </div>

          <div className="payroll-details-employee-card">
            <div className="payroll-details-employee-avatar">JA</div>
            <div className="payroll-details-employee-info">
              <h2>John Anderson</h2>
              <p>Senior Developer · Engineering</p>
              <span>Employee ID: EMP-2024-001</span>
            </div>
            <div className="payroll-details-employee-meta">
              <span>Employment Type</span>
              <strong>Full-time</strong>
            </div>
          </div>

          <div className="payroll-details-summary">
            <div className="payroll-details-summary-card">
              <span>Gross Salary</span>
              <h2>$4,800.00</h2>
              <small>Before deductions</small>
            </div>
            <div className="payroll-details-summary-card">
              <span>Total Bonuses</span>
              <h2 className="positive">$300.00</h2>
              <small>Additional earnings</small>
            </div>
            <div className="payroll-details-summary-card">
              <span>Total Deductions</span>
              <h2 className="negative">$700.00</h2>
              <small>Taxes and other deductions</small>
            </div>
            <div className="payroll-details-summary-card net">
              <span>Net Salary</span>
              <h2>$4,400.00</h2>
              <small>Final payment amount</small>
            </div>
          </div>

          <div className="payroll-details-grid">
            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Earnings Breakdown</h2>
                <span>December 2026</span>
              </div>
              <div className="payroll-details-line">
                <span>Base Salary</span>
                <strong>$4,500.00</strong>
              </div>
              <div className="payroll-details-line">
                <span>Performance Bonus</span>
                <strong className="positive">+$200.00</strong>
              </div>
              <div className="payroll-details-line">
                <span>Additional Allowance</span>
                <strong className="positive">+$100.00</strong>
              </div>
              <div className="payroll-details-total">
                <span>Total Gross Earnings</span>
                <strong>$4,800.00</strong>
              </div>
            </div>

            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Deductions Breakdown</h2>
                <span>December 2026</span>
              </div>
              <div className="payroll-details-line">
                <span>Income Tax</span>
                <strong className="negative">-$450.00</strong>
              </div>
              <div className="payroll-details-line">
                <span>Insurance</span>
                <strong className="negative">-$150.00</strong>
              </div>
              <div className="payroll-details-line">
                <span>Other Deductions</span>
                <strong className="negative">-$100.00</strong>
              </div>
              <div className="payroll-details-total">
                <span>Total Deductions</span>
                <strong>$700.00</strong>
              </div>
            </div>
          </div>

          <div className="payroll-details-bottom-grid">
            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Payment Information</h2>
              </div>
              <div className="payroll-details-info-row">
                <span>Payment Date</span>
                <strong>December 1, 2026</strong>
              </div>
              <div className="payroll-details-info-row">
                <span>Payment Method</span>
                <strong>Bank Transfer</strong>
              </div>
              <div className="payroll-details-info-row">
                <span>Transaction Reference</span>
                <strong>TRX-2026-001245</strong>
              </div>
              <div className="payroll-details-info-row">
                <span>Processed By</span>
                <strong>Admin User</strong>
              </div>
            </div>

            <div className="payroll-details-net-card">
              <div className="payroll-details-net-icon">✓</div>
              <span>NET PAYMENT</span>
              <h2>$4,400.00</h2>
              <p>This amount was successfully paid to the employee.</p>
              <button className="payroll-details-receipt-btn">↓ Download Receipt</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PayrollDetails;
