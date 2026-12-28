
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getPayrollById,
  getPayrolls,
  updatePayroll,
  calculateNetSalary,
} from "./payrollData";
import "./EditPayroll.css";

function EditPayroll() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const payroll = getPayrollById(id);

    if (payroll) {
      setFormData({ ...payroll });
    }
  }, [id]);

  if (!formData) {
    return (
      <div className="hr-edit-payroll-not-found">
        <h2>Payroll Record Not Found</h2>
        <button onClick={() => navigate("/hr/payrolls")}>
          Back to Payrolls
        </button>
      </div>
    );
  }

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

    const duplicate = getPayrolls().some(
      (payroll) =>
        payroll.id !== id &&
        payroll.employeeId.trim().toLowerCase() ===
          formData.employeeId.trim().toLowerCase() &&
        payroll.payPeriod.trim().toLowerCase() ===
          formData.payPeriod.trim().toLowerCase()
    );

    if (duplicate) {
      setError("A payroll record already exists for this employee and pay period.");
      return;
    }

    updatePayroll(id, {
      ...formData,
      employeeId: formData.employeeId.trim(),
      employeeName: formData.employeeName.trim(),
      department: formData.department.trim(),
      position: formData.position.trim(),
      netSalary,
    });

    navigate(`/hr/payrolls/${id}`);
  };

  return (
    <div className="hr-edit-payroll-page">
      <div className="hr-edit-payroll-header">
        <button
          type="button"
          className="hr-edit-payroll-back"
          onClick={() => navigate(`/hr/payrolls/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>

        <h1>Edit Payroll</h1>
        <p>Update employee salary and payment information.</p>
      </div>

      <form className="hr-edit-payroll-form" onSubmit={handleSubmit}>
        <div className="hr-edit-payroll-section">
          <h3>Employee Information</h3>

          <div className="hr-edit-payroll-grid">
            <div className="hr-edit-payroll-field">
              <label>Employee ID *</label>
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-payroll-field">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-payroll-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-payroll-field">
              <label>Position *</label>
              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="hr-edit-payroll-section">
          <h3>Salary Information</h3>

          <div className="hr-edit-payroll-grid">
            <div className="hr-edit-payroll-field">
              <label>Pay Period *</label>
              <input
                name="payPeriod"
                value={formData.payPeriod}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-payroll-field">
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

            <div className="hr-edit-payroll-field">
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

            <div className="hr-edit-payroll-field">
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

            <div className="hr-edit-payroll-field">
              <label>Net Salary</label>
              <input
                value={netSalary.toLocaleString("tr-TR", {
                  style: "currency",
                  currency: "TRY",
                })}
                readOnly
                className="hr-edit-payroll-net"
              />
            </div>

            <div className="hr-edit-payroll-field">
              <label>Payment Date *</label>
              <input
                type="date"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-payroll-field">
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

            <div className="hr-edit-payroll-field">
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

            <div className="hr-edit-payroll-field full-width">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes || ""}
                onChange={handleChange}
                rows="4"
              />
            </div>
          </div>

          {error && <p className="hr-edit-payroll-error">{error}</p>}
        </div>

        <div className="hr-edit-payroll-actions">
          <button
            type="button"
            className="hr-edit-payroll-cancel"
            onClick={() => navigate(`/hr/payrolls/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="hr-edit-payroll-save">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPayroll;
