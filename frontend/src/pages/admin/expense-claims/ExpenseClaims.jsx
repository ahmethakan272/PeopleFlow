import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Receipt,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./ExpenseClaims.css";

const categoryLabels = {
  TRANSPORTATION: "Transportation",
  MEAL: "Meal",
  ACCOMMODATION: "Accommodation",
  EQUIPMENT: "Equipment",
  FUEL: "Fuel",
  OTHER: "Other",
};

const statusLabels = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  REIMBURSED: "Reimbursed",
};

const formatAmount = (amount, currency = "TRY") => {
  if (amount == null) return "-";

  return `${Number(amount).toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("tr-TR");
};

function ExpenseClaims() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/expense-claims");
        setClaims(response.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Expense claims could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, []);

  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      const searchText = [
        claim.title,
        claim.employeeName,
        claim.employeeId,
        claim.reviewerName,
        claim.description,
        claim.rejectionReason,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || claim.status === statusFilter;

      const matchesCategory =
        categoryFilter === "ALL" || claim.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [claims, search, statusFilter, categoryFilter]);

  const totalAmount = claims.reduce(
    (sum, claim) => sum + Number(claim.amount || 0),
    0
  );

  const stats = [
    {
      label: "Total Claims",
      value: claims.length,
      icon: Receipt,
      color: "blue",
    },
    {
      label: "Pending",
      value: claims.filter((claim) => claim.status === "PENDING").length,
      icon: Clock,
      color: "orange",
    },
    {
      label: "Approved",
      value: claims.filter((claim) => claim.status === "APPROVED").length,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "Rejected",
      value: claims.filter((claim) => claim.status === "REJECTED").length,
      icon: XCircle,
      color: "red",
    },
  ];

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this expense claim?"
      )
    ) {
      return;
    }

    try {
      setError("");

      await api.delete(`/expense-claims/${id}`);

      setClaims((prev) =>
        prev.filter((claim) => String(claim.id) !== String(id))
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Expense claim could not be deleted."
      );
    }
  };

  return (
    <div className="expense-page">
      <div className="expense-header">
        <div>
          <h1>Expense Management</h1>
          <p>View and manage employee expense claims.</p>
        </div>

        {canManage && (
          <button
            type="button"
            className="expense-primary-btn"
            onClick={() => navigate("/admin/expense-claims/create")}
          >
            <Plus size={18} />
            Add Expense
          </button>
        )}
      </div>

      {error && (
        <p className="expense-error" role="alert">
          {error}
        </p>
      )}

      <div className="expense-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="expense-stat-card" key={stat.label}>
              <div className={`expense-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div>
                <span>{stat.label}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="expense-summary">
        <div>
          <span>Total submitted amount</span>
          <h2>{formatAmount(totalAmount, "TRY")}</h2>
        </div>
        <p>Based on all currently listed claims (TRY total)</p>
      </div>

      <div className="expense-toolbar">
        <div className="expense-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee or description..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="ALL">All Categories</option>
          {Object.entries(categoryLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="expense-table-card">
        <div className="expense-table-heading">
          <div>
            <h3>Expense Claims</h3>
            <span>{filteredClaims.length} claims found</span>
          </div>
        </div>

        <div className="expense-table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Category</th>
                <th>Description</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="expense-empty">
                    Loading expense claims...
                  </td>
                </tr>
              ) : filteredClaims.length > 0 ? (
                filteredClaims.map((claim) => (
                  <tr key={claim.id}>
                    <td>
                      <div className="expense-employee-cell">
                        <div className="expense-avatar">
                          {claim.employeeName?.charAt(0) || "?"}
                        </div>

                        <div>
                          <strong>{claim.employeeName || "-"}</strong>
                          <span>ID: {claim.employeeId ?? "-"}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      {categoryLabels[claim.category] || claim.category || "-"}
                    </td>

                    <td className="expense-description">
                      {claim.title || claim.description || "-"}
                    </td>

                    <td>{formatDate(claim.expenseDate)}</td>

                    <td className="expense-amount">
                      {formatAmount(claim.amount, claim.currency)}
                    </td>

                    <td>
                      <span
                        className={`expense-status ${(claim.status || "pending").toLowerCase()}`}
                      >
                        {statusLabels[claim.status] || claim.status || "-"}
                      </span>
                    </td>

                    <td>
                      <div className="expense-actions">
                        <button
                          type="button"
                          title="View details"
                          onClick={() =>
                            navigate(`/admin/expense-claims/${claim.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        {canManage && (
                          <button
                            type="button"
                            title="Edit claim"
                            onClick={() =>
                              navigate(
                                `/admin/expense-claims/${claim.id}/edit`
                              )
                            }
                          >
                            <Pencil size={17} />
                          </button>
                        )}

                        {isAdmin && (
                          <button
                            type="button"
                            className="delete"
                            title="Delete claim"
                            onClick={() => handleDelete(claim.id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        )}
                      </div>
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

export default ExpenseClaims;
