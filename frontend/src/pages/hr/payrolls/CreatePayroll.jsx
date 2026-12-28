
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  addPayroll,
  calculateNetSalary,
} from "./payrollData";
import "./CreatePayroll.css";

function CreatePayroll() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    position: "",
    payPeriod: "December 2026",
    baseSalary: 0,
    bonus: 0,
    deductions: 0,
    paymentDate: "",
    paymentMethod: "Bank Transfer",
    status: "Pending",
    notes: "",
  });

  const [error, setError] = useState("");

  const netSalary = calculateNetSalary(
    formData.baseSalary,
    formData.bonus,
    formData.deductions
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: ["baseSalary", "bonus", "deductions"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.baseSalary <= 0 ||
      formData.bonus < 0 ||
      formData.deductions < 0
    ) {
      setError("Enter a valid salary, bonus and deduction amount.");
      return;
    }

    if (netSalary < 0) {
      setError("Net salary cannot be negative.");
      return;
    }

    addPayroll({
      ...formData,
      employeeId: formData.employeeId.trim(),
      employeeName: formData.employeeName.trim(),
      department: formData.department.trim(),
      position: formData.position.trim(),
      netSalary,
    });

    navigate("/hr/payrolls");
  };

  return (
    <div className="hr-create-payroll-page">
      <div className="hr-create-payroll-header">
        <button
          type="button"
          className="hr-create-payroll-back"
          onClick={() => navigate("/hr/payrolls")}
        >
          <ArrowLeft size={18} />
          Back to Payrolls
        </button>

        <h1>Create Payroll</h1>
        <p>Create a new employee salary record.</p>
      </div>

      <form className="hr-create-payroll-form" onSubmit={handleSubmit}>
        <div className="hr-create-payroll-section">
          <h3>Employee Information</h3>

          <div className="hr-create-payroll-grid">
            <div className="hr-create-payroll-field">
              <label>Employee ID *</label>
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="e.g. EMP-005"
                required
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                placeholder="Full name"
                required
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Department"
                required
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Position *</label>
              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="Job position"
                required
              />
            </div>
          </div>
        </div>

        <div className="hr-create-payroll-section">
          <h3>Salary Information</h3>

          <div className="hr-create-payroll-grid">
            <div className="hr-create-payroll-field">
              <label>Pay Period *</label>
              <input
                name="payPeriod"
                value={formData.payPeriod}
                onChange={handleChange}
                placeholder="e.g. December 2026"
                required
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Base Salary (₺) *</label>
              <input
                type="number"
                name="baseSalary"
                min="0"
                step="0.01"
                value={formData.baseSalary}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Bonus (₺)</label>
              <input
                type="number"
                name="bonus"
                min="0"
                step="0.01"
                value={formData.bonus}
                onChange={handleChange}
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Deductions (₺)</label>
              <input
                type="number"
                name="deductions"
                min="0"
                step="0.01"
                value={formData.deductions}
                onChange={handleChange}
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Net Salary</label>
              <input
                value={netSalary.toLocaleString("tr-TR", {
                  style: "currency",
                  currency: "TRY",
                })}
                readOnly
                className="hr-create-payroll-net"
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Payment Date *</label>
              <input
                type="date"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-create-payroll-field">
              <label>Payment Method *</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="hr-create-payroll-field">
              <label>Payment Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            <div className="hr-create-payroll-field full-width">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="4"
                placeholder="Additional payroll notes..."
              />
            </div>
          </div>

          {error && <p className="hr-create-payroll-error">{error}</p>}
        </div>

        <div className="hr-create-payroll-actions">
          <button
            type="button"
            className="hr-create-payroll-cancel"
            onClick={() => navigate("/hr/payrolls")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-create-payroll-save">
            <Save size={17} />
            Create Payroll
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePayroll;
