import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getExpenseClaims,
  getExpenseClaimStats,
} from "./expenseClaimsData";
import "./ExpenseClaims.css";

function ExpenseClaims() {
  const navigate = useNavigate();
  const [claims] = useState(getExpenseClaims);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        claim.employeeName.toLowerCase().includes(searchText) ||
        claim.employeeId.toLowerCase().includes(searchText) ||
        claim.id.toLowerCase().includes(searchText) ||
        claim.description.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || claim.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || claim.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [claims, search, statusFilter, categoryFilter]);

  const stats = getExpenseClaimStats(claims);

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "approved";
      case "Rejected":
        return "rejected";
      case "Pending":
        return "pending";
      default:
        return "";
    }
  };

  return (
    <div className="manager-expense-page">
      <div className="page-header">
        <div>
          <h1>Expense Claims</h1>
          <p>View and monitor expense claims submitted by your team.</p>
        </div>
      </div>

      <div className="expense-stats">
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

        <div className="expense-stat-card">
          <span>Total Amount</span>
          <strong>${stats.totalAmount.toLocaleString("en-US")}</strong>
        </div>
      </div>

      <div className="expense-filters">
        <input
          type="text"
          placeholder="Search by employee, claim ID or description..."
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

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Travel">Travel</option>
          <option value="Meals">Meals</option>
          <option value="Equipment">Equipment</option>
          <option value="Accommodation">Accommodation</option>
          <option value="Transportation">Transportation</option>
        </select>
      </div>

      <div className="expense-table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Claim ID</th>
              <th>Employee</th>
              <th>Department</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Expense Date</th>
              <th>Reviewer</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredClaims.length > 0 ? (
              filteredClaims.map((claim) => (
                <tr key={claim.id}>
                  <td>{claim.id}</td>
                  <td>{claim.employeeName}</td>
                  <td>{claim.department}</td>
                  <td>{claim.category}</td>
                  <td>
                    {claim.amount.toLocaleString("en-US")} {claim.currency}
                  </td>
                  <td>{claim.expenseDate}</td>
                  <td>{claim.reviewer}</td>
                  <td>
                    <span className={`expense-status ${getStatusClass(claim.status)}`}>
                      {claim.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="expense-view-btn"
                      onClick={() =>
                        navigate(`/manager/expense-claims/${claim.id}`)
                      }
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="expense-empty">
                  No expense claims found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExpenseClaims;