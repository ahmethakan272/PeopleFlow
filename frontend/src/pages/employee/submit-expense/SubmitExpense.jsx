import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addExpense } from "./expenseData";
import "./SubmitExpense.css";

function SubmitExpense() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    date: "",
    description: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.category ||
      !formData.amount ||
      !formData.date ||
      !formData.description.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(formData.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    addExpense({
      ...formData,
      amount: Number(formData.amount),
    });

    alert("Expense claim submitted successfully!");
    navigate("/employee/submit-expense");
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
          <label htmlFor="category">Expense Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            <option value="Transportation">Transportation</option>
            <option value="Meals">Meals</option>
            <option value="Accommodation">Accommodation</option>
            <option value="Office Supplies">Office Supplies</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="expense-form-group">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={handleChange}
          />
        </div>

        <div className="expense-form-group">
          <label htmlFor="date">Expense Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <div className="expense-form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Explain what this expense was for..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="expense-form-actions">
          <button
            type="button"
            className="expense-cancel-btn"
           onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button type="submit" className="expense-submit-btn">
            Submit Claim
          </button>
        </div>
      </form>
    </div>
  );
}

export default SubmitExpense;