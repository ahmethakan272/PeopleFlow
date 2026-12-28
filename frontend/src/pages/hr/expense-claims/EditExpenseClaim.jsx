
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getExpenseClaimById,
  getExpenseClaims,
  updateExpenseClaim
} from "./expenseClaimsData";
import "./ExpenseClaimForm.css";

function EditExpenseClaim() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const claim = getExpenseClaimById(id);

    if (claim) {
      setFormData({
        employeeId: claim.employeeId || "",
        employeeName: claim.employeeName || "",
        department: claim.department || "",
        category: claim.category || "Travel",
        description: claim.description || "",
        amount: claim.amount ?? "",
        expenseDate: claim.expenseDate || "",
        submittedDate: claim.submittedDate || "",
        reviewer: claim.reviewer || "",
        status: claim.status || "Pending",
        paymentDate: claim.paymentDate || "",
        notes: claim.notes || ""
      });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.employeeId.trim() ||
      !formData.employeeName.trim() ||
      !formData.department.trim() ||
      !formData.description.trim() ||
      !formData.reviewer.trim() ||
      !formData.expenseDate ||
      !formData.submittedDate
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(formData.amount) <= 0 || !formData.amount) {
      setError("Expense amount must be greater than zero.");
      return;
    }

    if (formData.expenseDate > formData.submittedDate) {
      setError("Expense date cannot be after the submission date.");
      return;
    }

    const duplicate = getExpenseClaims().some(
      (claim) =>
        claim.id !== id &&
        claim.employeeId.toLowerCase() === formData.employeeId.trim().toLowerCase() &&
        claim.description.trim().toLowerCase() === formData.description.trim().toLowerCase() &&
        claim.expenseDate === formData.expenseDate
    );

    if (duplicate) {
      setError("A similar expense claim already exists for this employee and date.");
      return;
    }

    updateExpenseClaim(id, {
      ...formData,
      employeeId: formData.employeeId.trim(),
      employeeName: formData.employeeName.trim(),
      department: formData.department.trim(),
      description: formData.description.trim(),
      reviewer: formData.reviewer.trim(),
      amount: Number(formData.amount)
    });

    navigate(`/hr/expense-claims/${id}`);
  };

  if (!formData) {
    return (
      <div className="hr-expense-form-page">
        <h2>Expense claim not found.</h2>
        <button
          className="hr-expense-cancel-btn"
          onClick={() => navigate("/hr/expense-claims")}
        >
          Back to Expense Claims
        </button>
      </div>
    );
  }

  return (
    <div className="hr-expense-form-page">
      <div className="hr-expense-form-header">
        <button
          type="button"
          className="hr-expense-back-btn"
          onClick={() => navigate(`/hr/expense-claims/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>

        <div>
          <h1>Edit Expense Claim</h1>
          <p>Update employee expense claim information.</p>
        </div>
      </div>

      <form className="hr-expense-form" onSubmit={handleSubmit}>
        {error && <div className="hr-expense-form-error">{error}</div>}

        <section className="hr-expense-form-section">
          <h2>Employee Information</h2>

          <div className="hr-expense-form-grid">
            <div className="hr-expense-form-group">
              <label>Employee ID *</label>
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Reviewer *</label>
              <input
                name="reviewer"
                value={formData.reviewer}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </section>

        <section className="hr-expense-form-section">
          <h2>Expense Information</h2>

          <div className="hr-expense-form-grid">
            <div className="hr-expense-form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Travel">Travel</option>
                <option value="Meals">Meals</option>
                <option value="Accommodation">Accommodation</option>
                <option value="Equipment">Equipment</option>
                <option value="Transportation">Transportation</option>
                <option value="Office Supplies">Office Supplies</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="hr-expense-form-group">
              <label>Amount (USD) *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Expense Date *</label>
              <input
                type="date"
                name="expenseDate"
                value={formData.expenseDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Submission Date *</label>
              <input
                type="date"
                name="submittedDate"
                value={formData.submittedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Reimbursed">Reimbursed</option>
              </select>
            </div>

            <div className="hr-expense-form-group">
              <label>Payment Date</label>
              <input
                type="date"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                disabled={formData.status !== "Reimbursed"}
              />
            </div>

            <div className="hr-expense-form-group full-width">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="hr-expense-form-group full-width">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
              />
            </div>
          </div>
        </section>

        <div className="hr-expense-form-actions">
          <button
            type="button"
            className="hr-expense-cancel-btn"
            onClick={() => navigate(`/hr/expense-claims/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="hr-expense-submit-btn">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditExpenseClaim;
