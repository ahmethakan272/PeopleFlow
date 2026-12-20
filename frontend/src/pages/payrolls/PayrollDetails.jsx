
import "./PayrollDetails.css";
import { Link } from "react-router-dom";
//import { Download } from "lucide-react";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Download, ArrowLeft } from "lucide-react";

function PayrollDetails() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="payroll-details-main">
        <Topbar
          title="Payroll Management"
          subtitle="Payroll Details"
        />

        <section className="payroll-details-content">
          <div className="payroll-details-top-actions">
            <div className="payroll-details-breadcrumb">
              <Link to="/payrolls">Payroll</Link>
              <span>/</span>
              <strong>Payroll Details</strong>
            </div>

            <Link to="/payrolls" className="payroll-details-back-btn">
              <ArrowLeft size={16} />
              Back to Payrolls
            </Link>
          </div>

          <div className="payroll-details-heading">
            <div>
              <h1>Payroll Details</h1>
              <p>Review complete salary and payment information.</p>
            </div>
            <div className="payroll-details-actions">
              <button className="payroll-details-secondary-btn">
                <Download size={16} />
                Download Payslip
              </button>
              <Link
                to="/payrolls/1/edit"
                className="payroll-details-primary-btn"
              >
                Edit Payroll
              </Link>
            </div>
          </div>

          <div className="payroll-details-status-card">
            <div>
              <span className="payroll-details-status-label">PAYMENT STATUS</span>
              <h2>
                <span className="payroll-details-status-dot"></span>
                Paid Successfully
              </h2>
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
              <button className="payroll-details-receipt-btn">
                <Download size={16} />
                Download Receipt
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PayrollDetails;
