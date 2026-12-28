
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  User,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  Wallet,
  CreditCard,
  CircleDollarSign,
  FileText,
} from "lucide-react";
import { getPayrollById, formatCurrency } from "./payrollData";
import "./PayrollDetails.css";

function PayrollDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [payroll, setPayroll] = useState(null);

  useEffect(() => {
    setPayroll(getPayrollById(id));
  }, [id]);

  if (!payroll) {
    return (
      <div className="hr-payroll-details-not-found">
        <h2>Payroll Record Not Found</h2>
        <button onClick={() => navigate("/hr/payrolls")}>
          Back to Payrolls
        </button>
      </div>
    );
  }

  return (
    <div className="hr-payroll-details-page">
      <div className="hr-payroll-details-header">
        <button
          className="hr-payroll-details-back"
          onClick={() => navigate("/hr/payrolls")}
        >
          <ArrowLeft size={18} />
          Back to Payrolls
        </button>

        <div className="hr-payroll-details-heading">
          <div>
            <div className="hr-payroll-details-title-row">
              <h1>Payroll Details</h1>
              <span
                className={`hr-payroll-details-status ${payroll.status.toLowerCase()}`}
              >
                {payroll.status}
              </span>
            </div>
            <p>{payroll.id} · {payroll.payPeriod}</p>
          </div>

          <button
            className="hr-payroll-details-edit"
            onClick={() => navigate(`/hr/payrolls/${payroll.id}/edit`)}
          >
            <Edit size={17} />
            Edit Payroll
          </button>
        </div>
      </div>

      <div className="hr-payroll-details-summary">
        <div className="hr-payroll-details-summary-card">
          <span>Base Salary</span>
          <strong>{formatCurrency(payroll.baseSalary)}</strong>
        </div>

        <div className="hr-payroll-details-summary-card">
          <span>Bonus</span>
          <strong className="positive">
            +{formatCurrency(payroll.bonus)}
          </strong>
        </div>

        <div className="hr-payroll-details-summary-card">
          <span>Deductions</span>
          <strong className="negative">
            -{formatCurrency(payroll.deductions)}
          </strong>
        </div>

        <div className="hr-payroll-details-summary-card net">
          <span>Net Salary</span>
          <strong>{formatCurrency(payroll.netSalary)}</strong>
        </div>
      </div>

      <div className="hr-payroll-details-content">
        <section className="hr-payroll-details-card">
          <h3>Employee Information</h3>

          <div className="hr-payroll-details-info-grid">
            <div className="hr-payroll-details-info">
              <User size={19} />
              <div>
                <span>Employee Name</span>
                <strong>{payroll.employeeName}</strong>
              </div>
            </div>

            <div className="hr-payroll-details-info">
              <FileText size={19} />
              <div>
                <span>Employee ID</span>
                <strong>{payroll.employeeId}</strong>
              </div>
            </div>

            <div className="hr-payroll-details-info">
              <Building2 size={19} />
              <div>
                <span>Department</span>
                <strong>{payroll.department}</strong>
              </div>
            </div>

            <div className="hr-payroll-details-info">
              <BriefcaseBusiness size={19} />
              <div>
                <span>Position</span>
                <strong>{payroll.position}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="hr-payroll-details-card">
          <h3>Payment Information</h3>

          <div className="hr-payroll-details-info-grid">
            <div className="hr-payroll-details-info">
              <CalendarDays size={19} />
              <div>
                <span>Pay Period</span>
                <strong>{payroll.payPeriod}</strong>
              </div>
            </div>

            <div className="hr-payroll-details-info">
              <CalendarDays size={19} />
              <div>
                <span>Payment Date</span>
                <strong>{payroll.paymentDate}</strong>
              </div>
            </div>

            <div className="hr-payroll-details-info">
              <CreditCard size={19} />
              <div>
                <span>Payment Method</span>
                <strong>{payroll.paymentMethod}</strong>
              </div>
            </div>

            <div className="hr-payroll-details-info">
              <Wallet size={19} />
              <div>
                <span>Payment Status</span>
                <strong>{payroll.status}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="hr-payroll-details-card">
          <h3>Salary Breakdown</h3>

          <div className="hr-payroll-details-breakdown">
            <div>
              <span>Base Salary</span>
              <strong>{formatCurrency(payroll.baseSalary)}</strong>
            </div>

            <div>
              <span>Bonus</span>
              <strong className="positive">
                +{formatCurrency(payroll.bonus)}
              </strong>
            </div>

            <div>
              <span>Deductions</span>
              <strong className="negative">
                -{formatCurrency(payroll.deductions)}
              </strong>
            </div>

            <div className="total">
              <span>Net Salary</span>
              <strong>{formatCurrency(payroll.netSalary)}</strong>
            </div>
          </div>
        </section>

        {payroll.notes && (
          <section className="hr-payroll-details-card">
            <h3>Additional Notes</h3>
            <p className="hr-payroll-details-notes">{payroll.notes}</p>
          </section>
        )}
      </div>
    </div>
  );
}

export default PayrollDetails;
