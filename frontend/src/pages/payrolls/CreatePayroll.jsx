
import { useEffect, useState } from "react";
import "./CreatePayroll.css";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

const initialForm = {
  employeeId: "",
  payrollMonth: "",
  payrollYear: new Date().getFullYear(),
  paymentDate: "",
  grossSalary: "",
  bonus: "0",
  overtimePay: "0",
  additionalPayment: "0",
  performanceBonus: "0",
  socialSecurityDeduction: "0",
  unemploymentDeduction: "0",
  incomeTax: "0",
  stampTax: "0",
  description: "",
};

function CreatePayroll() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get("/employees");
        setEmployees(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Employees could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.employeeId || !form.payrollMonth || !form.payrollYear || !form.grossSalary) {
      setError("Please fill in all required fields.");
      return;
    }

    const payload = {
      employeeId: Number(form.employeeId),
      payrollMonth: Number(form.payrollMonth),
      payrollYear: Number(form.payrollYear),
      grossSalary: Number(form.grossSalary),
      bonus: Number(form.bonus || 0),
      overtimePay: Number(form.overtimePay || 0),
      additionalPayment: Number(form.additionalPayment || 0),
      performanceBonus: Number(form.performanceBonus || 0),
      socialSecurityDeduction: Number(form.socialSecurityDeduction || 0),
      unemploymentDeduction: Number(form.unemploymentDeduction || 0),
      incomeTax: Number(form.incomeTax || 0),
      stampTax: Number(form.stampTax || 0),
      paymentDate: form.paymentDate || null,
      description: form.description,
    };

    try {
      setSaving(true);
      await api.post("/payrolls", payload);
      navigate("/payrolls");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Payroll could not be created. Please check the information."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-payroll-main">
        <Topbar
          title="Create Payroll"
          subtitle="Prepare a new employee payroll record"
        />

        <div className="create-payroll-content">
          <div className="create-payroll-top-actions">
            <div className="payroll-breadcrumb">
              <Link to="/payrolls">Payroll</Link>
              <span>/</span>
              <strong>Create Payroll</strong>
            </div>

            <Link to="/payrolls" className="return-payroll-btn">
              <ArrowLeft size={16} />
              Return to Payroll
            </Link>
          </div>

          <div className="create-payroll-heading">
            <div>
              <h1>Create New Payroll</h1>
              <p>Enter employee salary and payment information.</p>
            </div>
            <span className="payroll-period-badge">New Record</span>
          </div>

          {error && <div className="payroll-error">{error}</div>}

          <form className="create-payroll-form" onSubmit={handleSubmit}>
            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Employee Information</h3>
                <p>Select the employee for this payroll record.</p>
              </div>

              <div className="payroll-form-grid">
                <div className="payroll-form-group full-width">
                  <label>Employee *</label>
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
                        {employee.firstName} {employee.lastName} - {employee.employeeNumber}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Payroll Period</h3>
                <p>Define the payment period and date.</p>
              </div>

              <div className="payroll-form-grid">
                <div className="payroll-form-group">
                  <label>Payroll Month *</label>
                  <select
                    name="payrollMonth"
                    value={form.payrollMonth}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select month</option>
                    {[
                      "January", "February", "March", "April",
                      "May", "June", "July", "August",
                      "September", "October", "November", "December"
                    ].map((month, index) => (
                      <option key={month} value={index + 1}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="payroll-form-group">
                  <label>Payroll Year *</label>
                  <input
                    type="number"
                    name="payrollYear"
                    value={form.payrollYear}
                    onChange={handleChange}
                    min="2000"
                    required
                  />
                </div>

                <div className="payroll-form-group">
                  <label>Payment Date</label>
                  <input
                    type="date"
                    name="paymentDate"
                    value={form.paymentDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </section>

            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Salary Breakdown</h3>
                <p>Enter earnings and deductions for this period.</p>
              </div>

              <div className="payroll-form-grid">
                <div className="payroll-form-group">
                  <label>Gross Salary *</label>
                  <input
                    type="number"
                    name="grossSalary"
                    value={form.grossSalary}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="payroll-form-group">
                  <label>Bonus</label>
                  <input type="number" name="bonus" value={form.bonus} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Overtime Pay</label>
                  <input type="number" name="overtimePay" value={form.overtimePay} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Additional Payment</label>
                  <input type="number" name="additionalPayment" value={form.additionalPayment} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Performance Bonus</label>
                  <input type="number" name="performanceBonus" value={form.performanceBonus} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Social Security Deduction</label>
                  <input type="number" name="socialSecurityDeduction" value={form.socialSecurityDeduction} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Unemployment Deduction</label>
                  <input type="number" name="unemploymentDeduction" value={form.unemploymentDeduction} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Income Tax</label>
                  <input type="number" name="incomeTax" value={form.incomeTax} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="payroll-form-group">
                  <label>Stamp Tax</label>
                  <input type="number" name="stampTax" value={form.stampTax} onChange={handleChange} min="0" step="0.01" />
                </div>
              </div>
            </section>

            <section className="payroll-form-section">
              <div className="payroll-section-title">
                <h3>Additional Notes</h3>
                <p>Add any relevant information about this payroll.</p>
              </div>

              <div className="payroll-form-group full-width">
                <label>Notes</label>
                <textarea
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter additional notes..."
                />
              </div>
            </section>

            <div className="create-payroll-actions">
              <Link to="/payrolls" className="payroll-cancel-btn">
                Cancel
              </Link>

              <button
                type="submit"
                className="payroll-submit-btn"
                disabled={saving || loading}
              >
                {saving ? "Creating..." : "Create Payroll"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreatePayroll;
