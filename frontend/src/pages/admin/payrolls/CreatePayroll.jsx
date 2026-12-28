import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./PayrollForm.css";

const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

const initialForm = {
  employeeId: "",
  payrollMonth: String(new Date().getMonth() + 1),
  payrollYear: String(new Date().getFullYear()),
  grossSalary: "",
  bonus: "0",
  overtimePay: "0",
  additionalPayment: "0",
  paymentDate: "",
  description: "",
};

function CreatePayroll() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get("/employees");
        setEmployees(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee list could not be loaded."
        );
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchEmployees();
  }, []);

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const totalPayment =
    Number(form.grossSalary || 0) +
    Number(form.bonus || 0) +
    Number(form.overtimePay || 0) +
    Number(form.additionalPayment || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const grossSalary = Number(form.grossSalary);
    const bonus = Number(form.bonus);
    const overtimePay = Number(form.overtimePay);
    const additionalPayment = Number(form.additionalPayment);
    const payrollMonth = Number(form.payrollMonth);
    const payrollYear = Number(form.payrollYear);

    if (!form.employeeId) {
      setError("Please select an employee.");
      return;
    }

    if (!Number.isFinite(grossSalary) || grossSalary <= 0) {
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
      setError("Please enter valid additional payment amounts.");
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
      employeeId: Number(form.employeeId),
      grossSalary,
      bonus,
      overtimePay,
      additionalPayment,
      payrollMonth,
      payrollYear,
      paymentDate: form.paymentDate,
      description: form.description.trim(),
    };

    setSaving(true);

    try {
      await api.post("/payrolls", requestData);
      navigate("/admin/payrolls");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Payroll could not be created."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="payroll-form-page">
      <div className="payroll-form-header">
        <div>
          <h1>Create Payroll</h1>
          <p>Create a new employee payroll record.</p>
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
              <label htmlFor="employeeId">Employee *</label>
              <select
                id="employeeId"
                name="employeeId"
                value={form.employeeId}
                onChange={updateField}
                required
                disabled={loadingEmployees}
              >
                <option value="">
                  {loadingEmployees
                    ? "Loading employees..."
                    : "Select employee"}
                </option>

                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.firstName} {employee.lastName} (
                    {employee.employeeNumber})
                  </option>
                ))}
              </select>

              {!loadingEmployees && employees.length === 0 && (
                <small>No employees found.</small>
              )}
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
                placeholder="0.00"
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
            disabled={saving || loadingEmployees || employees.length === 0}
          >
            <Save size={17} />
            {saving ? "Creating..." : "Create Payroll"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePayroll;
