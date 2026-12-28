import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getExpenses,
  getExpenseStats,
} from "./expenseData";
import "./MyExpenses.css";

function MyExpenses() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalAmount: 0,
  });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setExpenses(getExpenses());
    setStats(getExpenseStats());
  }, []);

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.id.toLowerCase().includes(search.toLowerCase()) ||
      expense.category.toLowerCase().includes(search.toLowerCase()) ||
      expense.description.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || expense.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <div className="my-expenses-page">
      <div className="my-expenses-header">
        <div>
          <h1>My Expense Claims</h1>
          <p>View and track your submitted expense claims.</p>
        </div>

        <button
          className="new-expense-btn"
          onClick={() => navigate("/employee/submit-expense/create")}
        >
          + Submit Expense
        </button>
      </div>

      <div className="expense-stats-grid">
        <div className="expense-stat-card">
          <span>Total Claims</span>
          <strong>{stats.total}</strong>
        </div>

        <div className="expense-stat-card">
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </div>

        <div className="expense-stat-card">
          <span>Approved</span>
          <strong>{stats.approved}</strong>
        </div>

        <div className="expense-stat-card">
          <span>Rejected</span>
          <strong>{stats.rejected}</strong>
        </div>
      </div>

      <div className="expense-list-card">
        <div className="expense-list-toolbar">
          <input
            type="text"
            placeholder="Search expense claims..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="expense-table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Expense Date</th>
                <th>Submitted At</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredExpenses.length > 0 ? (
                filteredExpenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.id}</td>
                    <td>{expense.category}</td>
                    <td>{formatAmount(expense.amount)}</td>
                    <td>{expense.date}</td>
                    <td>{expense.submittedAt}</td>
                    <td>
                      <span
                        className={`expense-status ${expense.status.toLowerCase()}`}
                      >
                        {expense.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="expense-view-btn"
                        onClick={() =>
                          navigate(`/employee/submit-expense/${expense.id}`)
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="expense-empty">
                    No expense claims found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyExpenses;