import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./SubmitExpense.css";

function SubmitExpense() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    amount: "",
    expenseDate: "",
    description: "",
    receiptUrl: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.amount ||
      !formData.expenseDate
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(formData.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    if (formData.title.trim().length > 150) {
      setError("Title cannot exceed 150 characters.");
      return;
    }

    if (formData.description.length > 1000) {
      setError("Description cannot exceed 1000 characters.");
      return;
    }

    if (formData.receiptUrl.trim().length > 500) {
      setError("Receipt URL cannot exceed 500 characters.");
      return;
    }

    try {
      setLoading(true);

      const employeeResponse = await api.get("/employees/me");
      const employeeId = employeeResponse.data.id;

      const requestData = {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        category: formData.category,
        amount: Number(formData.amount),
        currency: "TRY",
        expenseDate: formData.expenseDate,
        status: "PENDING",
        receiptUrl: formData.receiptUrl.trim() || null,
        employeeId,
      };

      await api.post("/expense-claims", requestData);

      alert("Expense claim submitted successfully!");
      navigate("/employee/submit-expense");
    } catch (err) {
      console.error("Expense claim could not be submitted:", err);

      const responseMessage =
        err.response?.data?.message ||
        err.response?.data?.error;

      setError(
        responseMessage ||
          "Expense claim could not be submitted. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submit-expense-page">
      <div className="submit-expense-header">
        <div>
          <h1>Submit Expense</h1>
          <p>Submit a new expense claim for reimbursement.</p>
        </div>
      </div>

      <form className="submit-expense-form" onSubmit={handleSubmit}>
        {error && <div className="expense-error">{error}</div>}

        <div className="expense-form-group">
          <label htmlFor="title">Expense Title</label>
          <input
            id="title"
            name="title"
            type="text"
            maxLength="150"
            placeholder="Enter expense title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="expense-form-group">
          <label htmlFor="category">Expense Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="TRANSPORTATION">Transportation</option>
            <option value="MEAL">Meal</option>
            <option value="ACCOMMODATION">Accommodation</option>
            <option value="EQUIPMENT">Equipment</option>
            <option value="FUEL">Fuel</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="expense-form-group">
          <label htmlFor="amount">Amount (TRY)</label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="0.01"
            max="9999999999.99"
            step="0.01"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="expense-form-group">
          <label htmlFor="expenseDate">Expense Date</label>
          <input
            id="expenseDate"
            name="expenseDate"
            type="date"
            value={formData.expenseDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="expense-form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            maxLength="1000"
            placeholder="Explain what this expense was for..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="expense-form-group">
          <label htmlFor="receiptUrl">Receipt URL</label>
          <input
            id="receiptUrl"
            name="receiptUrl"
            type="url"
            maxLength="500"
            placeholder="https://..."
            value={formData.receiptUrl}
            onChange={handleChange}
          />
        </div>

        <div className="expense-form-actions">
          <button
            type="button"
            className="expense-cancel-btn"
            onClick={() => navigate(-1)}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="expense-submit-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Claim"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default SubmitExpense;
