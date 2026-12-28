import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getExpenseById } from "./expenseData";
import "./ExpenseDetails.css";

function ExpenseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expense, setExpense] = useState(null);

  useEffect(() => {
    setExpense(getExpenseById(id));
  }, [id]);

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  if (!expense) {
    return (
      <div className="expense-details-page">
        <h2>Expense Claim Not Found</h2>
        <button onClick={() => navigate("/employee/submit-expense")}>
          Back to My Expenses
        </button>
      </div>
    );
  }

  return (
    <div className="expense-details-page">
      <div className="expense-details-header">
        <div>
          <h1>Expense Claim Details</h1>
          <p>Claim ID: {expense.id}</p>
        </div>

        <button
          className="expense-back-btn"
          onClick={() => navigate("/employee/submit-expense")}
        >
          Back to My Expenses
        </button>
      </div>

      <div className="expense-details-card">
        <div className="expense-details-top">
          <div>
            <span className="expense-detail-label">Claim Amount</span>
            <h2>{formatAmount(expense.amount)}</h2>
          </div>

          <span
            className={`expense-status ${expense.status.toLowerCase()}`}
          >
            {expense.status}
          </span>
        </div>

        <div className="expense-details-grid">
          <div className="expense-detail-item">
            <span className="expense-detail-label">Employee</span>
            <strong>{expense.employeeName}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Employee ID</span>
            <strong>{expense.employeeId}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Category</span>
            <strong>{expense.category}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Expense Date</span>
            <strong>{expense.date}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Submission Date</span>
            <strong>{expense.submittedAt}</strong>
          </div>
        </div>

        <div className="expense-description">
          <span className="expense-detail-label">Description</span>
          <p>{expense.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ExpenseDetails;