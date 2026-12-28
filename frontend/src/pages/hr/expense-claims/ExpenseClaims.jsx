
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Eye, Edit, Receipt } from "lucide-react";
import {
  getExpenseClaims,
  formatExpenseCurrency
} from "./expenseClaimsData";
import "./ExpenseClaims.css";

function ExpenseClaims() {
  const navigate = useNavigate();
  const [claims, setClaims] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setClaims(getExpenseClaims());
  }, []);

  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        claim.employeeName?.toLowerCase().includes(searchText) ||
        claim.employeeId?.toLowerCase().includes(searchText) ||
        claim.department?.toLowerCase().includes(searchText) ||
        claim.category?.toLowerCase().includes(searchText) ||
        claim.description?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || claim.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [claims, search, statusFilter]);

  const totalAmount = claims.reduce(
    (sum, claim) => sum + Number(claim.amount || 0),
    0
  );

  const pendingAmount = claims
    .filter((claim) => claim.status === "Pending")
    .reduce((sum, claim) => sum + Number(claim.amount || 0), 0);

  const reimbursedAmount = claims
    .filter((claim) => claim.status === "Reimbursed")
    .reduce((sum, claim) => sum + Number(claim.amount || 0), 0);

  const statusClass = (status) =>
    status?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="hr-expenses-page">
      <div className="hr-expenses-header">
        <div>
          <h1>Expense Claims</h1>
          <p>Manage employee expense claims and reimbursements.</p>
        </div>

        <button
          className="hr-expenses-add-btn"
          onClick={() => navigate("/hr/expense-claims/create")}
        >
          <Plus size={18} />
          Add Expense Claim
        </button>
      </div>

      <div className="hr-expenses-stats">
        <div className="hr-expenses-stat-card">
          <span>Total Claims</span>
          <strong>{claims.length}</strong>
        </div>

        <div className="hr-expenses-stat-card">
          <span>Total Amount</span>
          <strong>{formatExpenseCurrency(totalAmount)}</strong>
        </div>

        <div className="hr-expenses-stat-card">
          <span>Pending Amount</span>
          <strong>{formatExpenseCurrency(pendingAmount)}</strong>
        </div>

        <div className="hr-expenses-stat-card">
          <span>Reimbursed Amount</span>
          <strong>{formatExpenseCurrency(reimbursedAmount)}</strong>
        </div>
      </div>

      <div className="hr-expenses-content">
        <div className="hr-expenses-toolbar">
          <div className="hr-expenses-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee, department, category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Reimbursed">Reimbursed</option>
          </select>
        </div>

        <div className="hr-expenses-table-wrapper">
          <table className="hr-expenses-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Expense Date</th>
                <th>Reviewer</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClaims.length > 0 ? (
                filteredClaims.map((claim) => (
                  <tr key={claim.id}>
                    <td>
                      <div className="hr-expense-employee">
                        <strong>{claim.employeeName}</strong>
                        <small>{claim.employeeId}</small>
                      </div>
                    </td>

                    <td>{claim.department}</td>
                    <td>{claim.category}</td>
                    <td className="hr-expense-description">
                      {claim.description}
                    </td>
                    <td>{formatExpenseCurrency(claim.amount)}</td>
                    <td>{claim.expenseDate}</td>
                    <td>{claim.reviewer || "—"}</td>

                    <td>
                      <span className={`hr-expense-status ${statusClass(claim.status)}`}>
                        {claim.status}
                      </span>
                    </td>

                    <td>
                      <div className="hr-expenses-actions">
                        <button
                          title="View"
                          onClick={() => navigate(`/hr/expense-claims/${claim.id}`)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() => navigate(`/hr/expense-claims/${claim.id}/edit`)}
                        >
                          <Edit size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="hr-expenses-empty">
                    <Receipt size={28} />
                    <span>No expense claims found.</span>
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

export default ExpenseClaims;
