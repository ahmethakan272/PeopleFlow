import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, DollarSign, CalendarDays, User } from "lucide-react";
import { getPayrollById } from "./payrollData";
import "./PayrollDetails.css";

function PayrollDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const payroll = getPayrollById(id);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  if (!payroll) {
    return (
      <div className="payroll-details-page">
        <h2>Payroll not found</h2>
        <button onClick={() => navigate("/manager/my-payrolls")}>
          Back to Payrolls
        </button>
      </div>
    );
  }

  return (
    <div className="payroll-details-page">
      <div className="payroll-details-header">
        <div>
          <h1>Payroll Details</h1>
          <p>Detailed salary and payment information.</p>
        </div>

        <button
          className="payroll-back-btn"
          onClick={() => navigate("/manager/my-payrolls")}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <div className="payroll-details-card">
        <div className="payroll-details-title">
          <div className="payroll-details-icon">
            <DollarSign size={25} />
          </div>

          <div className="payroll-title-info">
            <h2>{payroll.employeeName}</h2>
            <span>{payroll.id}</span>
          </div>

          <span
            className={`payroll-status ${
              payroll.status === "Paid" ? "paid" : "pending"
            }`}
          >
            {payroll.status}
          </span>
        </div>

        <div className="payroll-details-grid">
          <div className="payroll-detail-item">
            <User size={18} />
            <span>Employee ID</span>
            <strong>{payroll.employeeId}</strong>
          </div>

          <div className="payroll-detail-item">
            <User size={18} />
            <span>Department</span>
            <strong>{payroll.department}</strong>
          </div>

          <div className="payroll-detail-item">
            <User size={18} />
            <span>Position</span>
            <strong>{payroll.position}</strong>
          </div>

          <div className="payroll-detail-item">
            <CalendarDays size={18} />
            <span>Payroll Period</span>
            <strong>
              {payroll.month} {payroll.year}
            </strong>
          </div>

          <div className="payroll-detail-item">
            <CalendarDays size={18} />
            <span>Payment Date</span>
            <strong>{payroll.paymentDate}</strong>
          </div>
        </div>

        <div className="payroll-salary-section">
          <h3>Salary Breakdown</h3>

          <div className="salary-row">
            <span>Base Salary</span>
            <strong>{formatCurrency(payroll.baseSalary)}</strong>
          </div>

          <div className="salary-row">
            <span>Bonuses</span>
            <strong className="salary-positive">
              +{formatCurrency(payroll.bonuses)}
            </strong>
          </div>

          <div className="salary-row">
            <span>Deductions</span>
            <strong className="salary-negative">
              -{formatCurrency(payroll.deductions)}
            </strong>
          </div>

          <div className="salary-row gross-row">
            <span>Gross Salary</span>
            <strong>{formatCurrency(payroll.grossSalary)}</strong>
          </div>

          <div className="salary-row net-row">
            <span>Net Salary</span>
            <strong>{formatCurrency(payroll.netSalary)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayrollDetails;