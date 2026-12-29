import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./MyExpenses.css";

function MyExpenses() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        const expensesResponse = await api.get(
          `/expense-claims/employee/${employeeId}`
        );

        setExpenses(
          Array.isArray(expensesResponse.data)
            ? expensesResponse.data
            : []
        );
      } catch (err) {
        console.error("Expense claims could not be loaded:", err);
        setError("Expense claims could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  const stats = {
    total: expenses.length,
    pending: expenses.filter(
      (expense) => expense.status === "PENDING"
    ).length,
    approved: expenses.filter(
      (expense) => expense.status === "APPROVED"
    ).length,
    rejected: expenses.filter(
      (expense) => expense.status === "REJECTED"
    ).length,
  };

  const filteredExpenses = expenses.filter((expense) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      String(expense.id).toLowerCase().includes(searchValue) ||
      String(expense.category || "").toLowerCase().includes(searchValue) ||
      String(expense.title || "").toLowerCase().includes(searchValue) ||
      String(expense.description || "").toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" || expense.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
      <div className="my-expenses-page">
        <p>Loading expense claims...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-expenses-page">
        <p>{error}</p>
      </div>
    );
  }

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
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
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
                    <td>
                      {formatAmount(expense.amount, expense.currency)}
                    </td>
                    <td>{expense.expenseDate || "-"}</td>
                    <td>{expense.createdAt || "-"}</td>
                    <td>
                      <span
                        className={`expense-status ${String(
                          expense.status || ""
                        ).toLowerCase()}`}
                      >
                        {formatStatus(expense.status)}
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
