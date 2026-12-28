
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, Receipt } from "lucide-react";
import {
  getExpenseClaimById,
  formatExpenseCurrency
} from "./expenseClaimsData";
import "./ExpenseClaimDetails.css";

function ExpenseClaimDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [claim, setClaim] = useState(null);

  useEffect(() => {
    setClaim(getExpenseClaimById(id));
  }, [id]);

  const statusClass = (status) =>
    status?.toLowerCase().replace(/\s+/g, "-");

  if (!claim) {
    return (
      <div className="hr-expense-details-page">
        <h2>Expense claim not found.</h2>
        <button
          className="hr-expense-detail-back"
          onClick={() => navigate("/hr/expense-claims")}
        >
          Back to Expense Claims
        </button>
      </div>
    );
  }

  return (
    <div className="hr-expense-details-page">
      <div className="hr-expense-details-header">
        <button
          className="hr-expense-detail-back"
          onClick={() => navigate("/hr/expense-claims")}
        >
          <ArrowLeft size={18} />
          Back to Expense Claims
        </button>

        <div className="hr-expense-details-heading">
          <div>
            <h1>Expense Claim Details</h1>
            <p>Claim ID: {claim.id}</p>
          </div>

          <button
            className="hr-expense-detail-edit"
            onClick={() => navigate(`/hr/expense-claims/${id}/edit`)}
          >
            <Edit size={17} />
            Edit Claim
          </button>
        </div>
      </div>

      <div className="hr-expense-detail-summary">
        <div className="hr-expense-detail-icon">
          <Receipt size={28} />
        </div>

        <div>
          <span>Claim Amount</span>
          <strong>{formatExpenseCurrency(claim.amount)}</strong>
        </div>

        <span className={`hr-expense-detail-status ${statusClass(claim.status)}`}>
          {claim.status}
        </span>
      </div>

      <div className="hr-expense-detail-grid">
        <section className="hr-expense-detail-card">
          <h2>Employee Information</h2>

          <div className="hr-expense-detail-row">
            <span>Employee Name</span>
            <strong>{claim.employeeName}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Employee ID</span>
            <strong>{claim.employeeId}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Department</span>
            <strong>{claim.department}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Reviewer</span>
            <strong>{claim.reviewer || "—"}</strong>
          </div>
        </section>

        <section className="hr-expense-detail-card">
          <h2>Expense Information</h2>

          <div className="hr-expense-detail-row">
            <span>Category</span>
            <strong>{claim.category}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Description</span>
            <strong>{claim.description}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Amount</span>
            <strong>{formatExpenseCurrency(claim.amount)}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Expense Date</span>
            <strong>{claim.expenseDate || "—"}</strong>
          </div>
        </section>

        <section className="hr-expense-detail-card">
          <h2>Submission Information</h2>

          <div className="hr-expense-detail-row">
            <span>Submission Date</span>
            <strong>{claim.submittedDate || "—"}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Current Status</span>
            <strong>{claim.status}</strong>
          </div>

          <div className="hr-expense-detail-row">
            <span>Payment Date</span>
            <strong>{claim.paymentDate || "Not paid yet"}</strong>
          </div>
        </section>

        <section className="hr-expense-detail-card">
          <h2>Additional Notes</h2>
          <p className="hr-expense-detail-notes">
            {claim.notes || "No additional notes."}
          </p>
        </section>
      </div>
    </div>
  );
}

export default ExpenseClaimDetails;
