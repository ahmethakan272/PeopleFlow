import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./PayrollForm.css";

const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

function EditPayroll() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        const response = await api.get(`/payrolls/${id}`);
        const payroll = response.data;

        setEmployee({
          name: payroll.employeeName || "Unknown employee",
          number: payroll.employeeNumber || "-",
        });

        setForm({
          grossSalary: String(payroll.grossSalary ?? ""),
          bonus: String(payroll.bonus ?? 0),
          overtimePay: String(payroll.overtimePay ?? 0),
          additionalPayment: String(payroll.additionalPayment ?? 0),
          payrollMonth: String(payroll.payrollMonth ?? 1),
          payrollYear: String(payroll.payrollYear ?? ""),
          paymentDate: payroll.paymentDate || "",
          description: payroll.description || "",
          status: payroll.status || "PENDING",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Payroll record could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayroll();
  }, [id]);

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const grossSalary = Number(form.grossSalary);
    const bonus = Number(form.bonus);
    const overtimePay = Number(form.overtimePay);
    const additionalPayment = Number(form.additionalPayment);
    const payrollMonth = Number(form.payrollMonth);
    const payrollYear = Number(form.payrollYear);

    if (!Number.isFinite(grossSalary) || grossSalary < 0.01) {
      setError("Gross salary must be greater than zero.");
      return;
    }

    if (
      !Number.isFinite(bonus) ||
      bonus < 0 ||
      !Number.isFinite(overtimePay) ||
      overtimePay < 0 ||
      !Number.isFinite(additionalPayment) ||
      additionalPayment < 0
    ) {
      setError("Please enter valid payment amounts.");
      return;
    }

    if (
      !Number.isInteger(payrollMonth) ||
      payrollMonth < 1 ||
      payrollMonth > 12 ||
      !Number.isInteger(payrollYear) ||
      payrollYear <= 0
    ) {
      setError("Please enter a valid payroll period.");
      return;
    }

    if (!form.paymentDate) {
      setError("Payment date is required.");
      return;
    }

    if (form.description.length > 500) {
      setError("Description cannot exceed 500 characters.");
      return;
    }

    const requestData = {
      grossSalary,
      bonus,
      overtimePay,
      additionalPayment,
      payrollMonth,
      payrollYear,
      paymentDate: form.paymentDate,
      description: form.description.trim(),
      status: form.status,
    };

    setSaving(true);

    try {
      await api.put(`/payrolls/${id}`, requestData);
      navigate("/admin/payrolls");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Payroll could not be updated."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="payroll-form-page">
        <h2>Loading payroll...</h2>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="payroll-form-page">
        <h2>Payroll record not found.</h2>
        {error && <p className="payroll-form-error">{error}</p>}

        <button
          type="button"
          className="payroll-back-btn"
          onClick={() => navigate("/admin/payrolls")}
        >
          <ArrowLeft size={17} />
          Back to Payrolls
        </button>
      </div>
    );
  }

  const totalPayment =
    Number(form.grossSalary || 0) +
    Number(form.bonus || 0) +
    Number(form.overtimePay || 0) +
    Number(form.additionalPayment || 0);

  return (
    <div className="payroll-form-page">
      <div className="payroll-form-header">
        <div>
          <h1>Edit Payroll</h1>
          <p>Update the employee payroll information.</p>
        </div>

        <button
          type="button"
          className="payroll-back-btn"
          onClick={() => navigate("/admin/payrolls")}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <form className="payroll-form-card" onSubmit={handleSubmit}>
        <div className="payroll-form-section">
          <h2>Employee Information</h2>

          <div className="payroll-form-grid">
            <div className="payroll-form-field">
              <label>Employee Name</label>
              <input value={employee?.name || ""} readOnly />
            </div>

            <div className="payroll-form-field">
              <label>Employee Number</label>
              <input value={employee?.number || ""} readOnly />
            </div>
          </div>
        </div>

        <div className="payroll-form-section">
          <h2>Payroll Information</h2>

          <div className="payroll-form-grid">
            <div className="payroll-form-field">
              <label htmlFor="payrollMonth">Month *</label>
              <select
                id="payrollMonth"
                name="payrollMonth"
                value={form.payrollMonth}
                onChange={updateField}
                required
              >
                {monthNames.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div className="payroll-form-field">
              <label htmlFor="payrollYear">Year *</label>
              <input
                id="payrollYear"
                type="number"
                name="payrollYear"
                min="1"
                value={form.payrollYear}
                onChange={updateField}
                required
              />
            </div>

            <div className="payroll-form-field">
              <label htmlFor="grossSalary">Gross Salary *</label>
              <input
                id="grossSalary"
                type="number"
                name="grossSalary"
                min="0.01"
                step="0.01"
                value={form.grossSalary}
                onChange={updateField}
                required
              />
            </div>

            <div className="payroll-form-field">
              <label htmlFor="bonus">Bonus</label>
              <input
                id="bonus"
                type="number"
                name="bonus"
                min="0"
                step="0.01"
                value={form.bonus}
                onChange={updateField}
              />
            </div>

            <div className="payroll-form-field">
              <label htmlFor="overtimePay">Overtime Pay</label>
              <input
                id="overtimePay"
                type="number"
                name="overtimePay"
                min="0"
                step="0.01"
                value={form.overtimePay}
                onChange={updateField}
              />
            </div>

            <div className="payroll-form-field">
              <label htmlFor="additionalPayment">
                Additional Payment
              </label>
              <input
                id="additionalPayment"
                type="number"
                name="additionalPayment"
                min="0"
                step="0.01"
                value={form.additionalPayment}
                onChange={updateField}
              />
            </div>

            <div className="payroll-form-field">
              <label htmlFor="paymentDate">Payment Date *</label>
              <input
                id="paymentDate"
                type="date"
                name="paymentDate"
                value={form.paymentDate}
                onChange={updateField}
                required
              />
            </div>

            <div className="payroll-form-field">
              <label htmlFor="status">Payment Status *</label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={updateField}
                required
              >
                <option value="PENDING">Pending</option>
                <option value="PAID">Paid</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            <div className="payroll-form-field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows="3"
                maxLength={500}
                value={form.description}
                onChange={updateField}
                placeholder="Optional description..."
              />
              <small>{form.description.length}/500</small>
            </div>
          </div>
        </div>

        <div className="payroll-net-preview">
          <span>Total Payment Before Deductions</span>
          <strong>
            {new Intl.NumberFormat("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }).format(totalPayment)}
          </strong>
          <small>
            Gross salary + bonus + overtime pay + additional payment
          </small>
        </div>

        {error && <p className="payroll-form-error">{error}</p>}

        <div className="payroll-form-actions">
          <button
            type="button"
            className="payroll-form-btn cancel"
            onClick={() => navigate("/admin/payrolls")}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="payroll-form-btn submit"
            disabled={saving}
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPayroll;
