import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../../../api/axios";
import "./ExpenseClaimForm.css";

const emptyForm = {
  employeeId: "",
  reviewerId: "",
  title: "",
  description: "",
  category: "TRANSPORTATION",
  amount: "",
  currency: "TRY",
  expenseDate: "",
  status: "PENDING",
  receiptUrl: "",
};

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

function CreateExpenseClaim() {
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get("/employees");
        setEmployees(response.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee list could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.employeeId) {
      setError("Please select an employee.");
      return;
    }

    if (Number(form.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    const requestData = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      category: form.category,
      amount: Number(form.amount),
      currency: form.currency.trim() || "TRY",
      expenseDate: form.expenseDate,
      status: form.status,
      receiptUrl: form.receiptUrl.trim() || null,
      employeeId: Number(form.employeeId),
      reviewerId: form.reviewerId
        ? Number(form.reviewerId)
        : null,
    };

    try {
      setSubmitting(true);

      await api.post("/expense-claims", requestData);

      navigate("/admin/expense-claims");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Expense claim could not be created."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getEmployeeName = (employee) =>
    `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

  return (
    <div className="expense-form-page">
      <div className="expense-form-header">
        <div>
          <h1>Add Expense Claim</h1>
          <p>Create a new employee expense claim.</p>
        </div>

        <button
          type="button"
          className="expense-form-btn cancel"
          onClick={() => navigate("/admin/expense-claims")}
        >
          <ArrowLeft size={15} /> Back to Claims
        </button>
      </div>

      <form className="expense-form-card" onSubmit={handleSubmit}>
        <h3>Expense Information</h3>

        {error && (
          <p className="expense-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="expense-form-grid">
          <label>
            Employee *
            <select
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="">
                {loading ? "Loading employees..." : "Select employee"}
              </option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {getEmployeeName(employee)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Reviewer
            <select
              name="reviewerId"
              value={form.reviewerId}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="">No reviewer selected</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {getEmployeeName(employee)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Expense Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Expense title"
              maxLength={150}
              required
            />
          </label>

          <label>
            Category *
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Amount *
            <input
              type="number"
              name="amount"
              min="0.01"
              max="9999999999.99"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
              required
            />
          </label>

          <label>
            Currency
            <input
              name="currency"
              value={form.currency}
              onChange={handleChange}
              maxLength={10}
              placeholder="TRY"
            />
          </label>

          <label>
            Expense Date *
            <input
              type="date"
              name="expenseDate"
              value={form.expenseDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="expense-form-full">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the expense..."
              maxLength={1000}
            />
          </label>

          <label className="expense-form-full">
            Receipt URL
            <input
              type="url"
              name="receiptUrl"
              value={form.receiptUrl}
              onChange={handleChange}
              maxLength={500}
              placeholder="https://..."
            />
          </label>
        </div>

        <div className="expense-form-actions">
          <button
            type="button"
            className="expense-form-btn cancel"
            onClick={() => navigate("/admin/expense-claims")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="expense-form-btn primary"
            disabled={submitting || loading}
          >
            {submitting ? "Creating..." : "Create Claim"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateExpenseClaim;
