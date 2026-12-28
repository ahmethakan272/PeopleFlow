
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  addExpenseClaim,
  getExpenseClaims
} from "./expenseClaimsData";
import "./ExpenseClaimForm.css";

function CreateExpenseClaim() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    category: "Travel",
    description: "",
    amount: "",
    expenseDate: new Date().toISOString().split("T")[0],
    submittedDate: new Date().toISOString().split("T")[0],
    reviewer: "",
    status: "Pending",
    paymentDate: "",
    notes: ""
  });

  const [error, setError] = useState("");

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
      !formData.expenseDate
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
        claim.employeeId.toLowerCase() === formData.employeeId.trim().toLowerCase() &&
        claim.description.trim().toLowerCase() === formData.description.trim().toLowerCase() &&
        claim.expenseDate === formData.expenseDate
    );

    if (duplicate) {
      setError("A similar expense claim already exists for this employee and date.");
      return;
    }

    addExpenseClaim({
      ...formData,
      employeeId: formData.employeeId.trim(),
      employeeName: formData.employeeName.trim(),
      department: formData.department.trim(),
      description: formData.description.trim(),
      reviewer: formData.reviewer.trim(),
      amount: Number(formData.amount)
    });

    navigate("/hr/expense-claims");
  };

  return (
    <div className="hr-expense-form-page">
      <div className="hr-expense-form-header">
        <button
          type="button"
          className="hr-expense-back-btn"
          onClick={() => navigate("/hr/expense-claims")}
        >
          <ArrowLeft size={18} />
          Back to Expense Claims
        </button>

        <div>
          <h1>Create Expense Claim</h1>
          <p>Add a new employee expense claim.</p>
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
                placeholder="e.g. EMP-001"
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Enter department"
                required
              />
            </div>

            <div className="hr-expense-form-group">
              <label>Reviewer *</label>
              <input
                name="reviewer"
                value={formData.reviewer}
                onChange={handleChange}
                placeholder="Enter reviewer name"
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
                placeholder="0.00"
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
                placeholder="Describe the expense..."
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
                placeholder="Additional notes..."
              />
            </div>
          </div>
        </section>

        <div className="hr-expense-form-actions">
          <button
            type="button"
            className="hr-expense-cancel-btn"
            onClick={() => navigate("/hr/expense-claims")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-expense-submit-btn">
            <Save size={17} />
            Create Expense Claim
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateExpenseClaim;
