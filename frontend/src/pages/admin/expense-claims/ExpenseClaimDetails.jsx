import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, ExternalLink } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./ExpenseClaimDetails.css";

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

const formatAmount = (amount, currency) => {
  if (amount == null) return "-";

  return `${Number(amount).toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency || "TRY"}`;
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("tr-TR");
};

const formatDateTime = (dateTime) => {
  if (!dateTime) return "-";

  return new Date(dateTime).toLocaleString("tr-TR");
};

function ExpenseClaimDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles } = useAuth();

  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canManage = roles.includes("ADMIN") || roles.includes("HR");

  useEffect(() => {
    const fetchClaim = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/expense-claims/${id}`);
        setClaim(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Expense claim information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchClaim();
  }, [id]);

  if (loading) {
    return (
      <div className="expense-details-page">
        <p>Loading expense claim...</p>
      </div>
    );
  }

  if (!claim) {
    return (
      <div className="expense-details-page">
        <h2>Expense claim not found.</h2>
        {error && <p role="alert">{error}</p>}
        <button
          type="button"
          onClick={() => navigate("/admin/expense-claims")}
        >
          Back to Claims
        </button>
      </div>
    );
  }

  return (
    <div className="expense-details-page">
      <div className="expense-details-header">
        <div>
          <h1>Expense Claim Details</h1>
          <p>Review the submitted expense information.</p>
        </div>

        <div className="expense-details-header-actions">
          <button
            type="button"
            className="expense-details-back"
            onClick={() => navigate("/admin/expense-claims")}
          >
            <ArrowLeft size={16} /> Back
          </button>

          {canManage && (
            <button
              type="button"
              className="expense-details-edit"
              onClick={() =>
                navigate(`/admin/expense-claims/${claim.id}/edit`)
              }
            >
              <Pencil size={16} /> Edit Claim
            </button>
          )}
        </div>
      </div>

      {error && <p role="alert">{error}</p>}

      <div className="expense-details-card">
        <div className="expense-details-title">
          <div>
            <h2>{claim.title}</h2>
            <p>{claim.employeeName || "Employee not specified"}</p>
          </div>

          <span
            className={`expense-details-status ${(claim.status || "pending").toLowerCase()}`}
          >
            {statusLabels[claim.status] || claim.status}
          </span>
        </div>

        <div className="expense-details-grid">
          <div>
            <span>Employee</span>
            <strong>{claim.employeeName || "-"}</strong>
          </div>

          <div>
            <span>Employee ID</span>
            <strong>{claim.employeeId ?? "-"}</strong>
          </div>

          <div>
            <span>Category</span>
            <strong>{categoryLabels[claim.category] || claim.category || "-"}</strong>
          </div>

          <div>
            <span>Amount</span>
            <strong>{formatAmount(claim.amount, claim.currency)}</strong>
          </div>

          <div>
            <span>Expense Date</span>
            <strong>{formatDate(claim.expenseDate)}</strong>
          </div>

          <div>
            <span>Reviewer</span>
            <strong>{claim.reviewerName || "-"}</strong>
          </div>

          <div>
            <span>Reviewer ID</span>
            <strong>{claim.reviewerId ?? "-"}</strong>
          </div>

          <div className="expense-details-description">
            <span>Description</span>
            <strong>{claim.description || "-"}</strong>
          </div>

          <div className="expense-details-description">
            <span>Rejection Reason</span>
            <strong>{claim.rejectionReason || "-"}</strong>
          </div>

          <div>
            <span>Reviewed At</span>
            <strong>{formatDateTime(claim.reviewedAt)}</strong>
          </div>

          <div>
            <span>Created At</span>
            <strong>{formatDateTime(claim.createdAt)}</strong>
          </div>

          <div>
            <span>Updated At</span>
            <strong>{formatDateTime(claim.updatedAt)}</strong>
          </div>

          <div className="expense-details-description">
            <span>Receipt</span>
            {claim.receiptUrl ? (
              <a
                href={claim.receiptUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Receipt <ExternalLink size={14} />
              </a>
            ) : (
              <strong>-</strong>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpenseClaimDetails;
