import { useNavigate, useParams } from "react-router-dom";
import { getExpenseClaimById } from "./expenseClaimsData";
import "./ExpenseClaimDetails.css";

function ExpenseClaimDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const claim = getExpenseClaimById(id);

  if (!claim) {
    return (
      <div className="expense-details-page">
        <h2>Expense Claim Not Found</h2>
        <button onClick={() => navigate("/manager/expense-claims")}>
          Back to Expense Claims
        </button>
      </div>
    );
  }

  const statusClass = claim.status.toLowerCase();

  return (
    <div className="expense-details-page">
      <div className="expense-details-header">
        <div>
          <h1>Expense Claim Details</h1>
          <p>View submitted expense claim information.</p>
        </div>

        <button
          className="expense-back-btn"
          onClick={() => navigate("/manager/expense-claims")}
        >
          Back to Expense Claims
        </button>
      </div>

      <div className="expense-details-card">
        <div className="expense-details-title">
          <div>
            <h2>{claim.employeeName}</h2>
            <span>{claim.id}</span>
          </div>

          <span className={`expense-status ${statusClass}`}>
            {claim.status}
          </span>
        </div>

        <div className="expense-details-grid">
          <div className="expense-detail-item">
            <span>Employee ID</span>
            <strong>{claim.employeeId}</strong>
          </div>

          <div className="expense-detail-item">
            <span>Department</span>
            <strong>{claim.department}</strong>
          </div>

          <div className="expense-detail-item">
            <span>Category</span>
            <strong>{claim.category}</strong>
          </div>

          <div className="expense-detail-item">
            <span>Amount</span>
            <strong>
              {claim.amount.toLocaleString("en-US")} {claim.currency}
            </strong>
          </div>

          <div className="expense-detail-item">
            <span>Expense Date</span>
            <strong>{claim.expenseDate}</strong>
          </div>

          <div className="expense-detail-item">
            <span>Submitted Date</span>
            <strong>{claim.submittedDate}</strong>
          </div>

          <div className="expense-detail-item">
            <span>Reviewer</span>
            <strong>{claim.reviewer}</strong>
          </div>
        </div>

        <div className="expense-description">
          <h3>Expense Description</h3>
          <p>{claim.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ExpenseClaimDetails;