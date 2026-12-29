import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./ExpenseDetails.css";

function ExpenseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        const expensesResponse = await api.get(
          `/expense-claims/employee/${employeeId}`
        );

        const expenses = Array.isArray(expensesResponse.data)
          ? expensesResponse.data
          : [];

        const foundExpense = expenses.find(
          (item) => String(item.id) === String(id)
        );

        setExpense(foundExpense || null);
      } catch (err) {
        console.error("Expense details could not be loaded:", err);
        setError("Expense details could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpense();
  }, [id]);

  const formatAmount = (amount, currency) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
    }).format(Number(amount || 0));

  const formatStatus = (status) => {
    if (!status) return "";

    return status
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  if (loading) {
    return (
      <div className="expense-details-page">
        <p>Loading expense details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="expense-details-page">
        <h2>{error}</h2>
        <button onClick={() => navigate("/employee/submit-expense")}>
          Back to My Expenses
        </button>
      </div>
    );
  }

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
            <h2>
              {formatAmount(expense.amount, expense.currency)}
            </h2>
          </div>

          <span
            className={`expense-status ${String(
              expense.status || ""
            ).toLowerCase()}`}
          >
            {formatStatus(expense.status)}
          </span>
        </div>

        <div className="expense-details-grid">
          <div className="expense-detail-item">
            <span className="expense-detail-label">Employee</span>
            <strong>{expense.employeeName || "-"}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Employee ID</span>
            <strong>{expense.employeeId ?? "-"}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Category</span>
            <strong>{expense.category || "-"}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Expense Date</span>
            <strong>{expense.expenseDate || "-"}</strong>
          </div>

          <div className="expense-detail-item">
            <span className="expense-detail-label">Submission Date</span>
            <strong>{expense.createdAt || "-"}</strong>
          </div>
        </div>

        <div className="expense-description">
          <span className="expense-detail-label">Description</span>
          <p>{expense.description || expense.title || "-"}</p>
        </div>

        {expense.rejectionReason && (
          <div className="expense-description">
            <span className="expense-detail-label">Rejection Reason</span>
            <p>{expense.rejectionReason}</p>
          </div>
        )}

        {expense.receiptUrl && (
          <div className="expense-description">
            <span className="expense-detail-label">Receipt</span>
            <a
              href={expense.receiptUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Receipt
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExpenseDetails;
