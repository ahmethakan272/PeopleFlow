import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Wallet,
  DollarSign,
  TrendingUp,
  TrendingDown,
  CheckCircle,
} from "lucide-react";

import { getPayrollById } from "./payrollData";
import "./PayrollDetails.css";

function PayrollDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const payroll = getPayrollById(id);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  if (!payroll) {
    return (
      <div className="employee-payroll-details-page">
        <div className="employee-payroll-not-found">
          <h2>Payroll Not Found</h2>
          <p>The payroll record you are looking for could not be found.</p>

          <button
            onClick={() => navigate("/employee/my-payrolls")}
          >
            <ArrowLeft size={17} />
            Back to My Payroll
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-payroll-details-page">
      <div className="employee-payroll-details-header">
        <div>
          <h1>Payroll Details</h1>
          <p>Detailed information about your salary payment.</p>
        </div>

        <button
          className="employee-payroll-back-btn"
          onClick={() => navigate("/employee/my-payrolls")}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <div className="employee-payroll-details-card">
        <div className="employee-payroll-details-title">
          <div>
            <span className="employee-payroll-details-id">
              {payroll.id}
            </span>
            <h2>
              {payroll.month} {payroll.year} Payroll
            </h2>
          </div>

          <span
            className={`employee-payroll-details-status ${payroll.status.toLowerCase()}`}
          >
            {payroll.status}
          </span>
        </div>

        <div className="employee-payroll-details-summary">
          <div className="employee-payroll-summary-icon">
            <Wallet size={25} />
          </div>

          <div>
            <span>Net Salary</span>
            <h2>{formatCurrency(payroll.netSalary)}</h2>
          </div>
        </div>

        <div className="employee-payroll-information">
          <h3>Payment Information</h3>

          <div className="employee-payroll-info-grid">
            <div>
              <CalendarDays size={19} />
              <span>Payroll Period</span>
              <strong>
                {payroll.month} {payroll.year}
              </strong>
            </div>

            <div>
              <CheckCircle size={19} />
              <span>Payment Date</span>
              <strong>{payroll.paymentDate}</strong>
            </div>

            <div>
              <DollarSign size={19} />
              <span>Employee</span>
              <strong>{payroll.employeeName}</strong>
            </div>
          </div>
        </div>

        <div className="employee-payroll-breakdown">
          <h3>Salary Breakdown</h3>

          <div className="employee-payroll-breakdown-row">
            <div>
              <Wallet size={18} />
              <span>Basic Salary</span>
            </div>
            <strong>{formatCurrency(payroll.basicSalary)}</strong>
          </div>

          <div className="employee-payroll-breakdown-row positive">
            <div>
              <TrendingUp size={18} />
              <span>Allowances</span>
            </div>
            <strong>+ {formatCurrency(payroll.allowances)}</strong>
          </div>

          <div className="employee-payroll-breakdown-row negative">
            <div>
              <TrendingDown size={18} />
              <span>Deductions</span>
            </div>
            <strong>- {formatCurrency(payroll.deductions)}</strong>
          </div>

          <div className="employee-payroll-breakdown-total">
            <span>Net Salary</span>
            <strong>{formatCurrency(payroll.netSalary)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayrollDetails;