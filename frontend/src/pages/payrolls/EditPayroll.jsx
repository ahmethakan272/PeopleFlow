
import { useEffect, useState } from "react";
import "./EditPayroll.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

function EditPayroll() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payroll, setPayroll] = useState(null);
  const [form, setForm] = useState({
    grossSalary: "",
    bonus: "0",
    overtimePay: "0",
    additionalPayment: "0",
    performanceBonus: "0",
    socialSecurityDeduction: "0",
    unemploymentDeduction: "0",
    incomeTax: "0",
    stampTax: "0",
    payrollMonth: "",
    payrollYear: "",
    paymentDate: "",
    description: "",
    status: "PENDING",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        const response = await api.get(`/payrolls/${id}`);
        const data = response.data;

        setPayroll(data);
        setForm({
          grossSalary: data.grossSalary ?? "",
          bonus: data.bonus ?? 0,
          overtimePay: data.overtimePay ?? 0,
          additionalPayment: data.additionalPayment ?? 0,
          performanceBonus: data.performanceBonus ?? 0,
          socialSecurityDeduction: data.socialSecurityDeduction ?? 0,
          unemploymentDeduction: data.unemploymentDeduction ?? 0,
          incomeTax: data.incomeTax ?? 0,
          stampTax: data.stampTax ?? 0,
          payrollMonth: data.payrollMonth ?? "",
          payrollYear: data.payrollYear ?? "",
          paymentDate: data.paymentDate ?? "",
          description: data.description ?? "",
          status: data.status ?? "PENDING",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Payroll information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayroll();
  }, [id]);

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

    if (
      !form.grossSalary ||
      !form.payrollMonth ||
      !form.payrollYear ||
      !form.status
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const payload = {
      grossSalary: Number(form.grossSalary),
      bonus: Number(form.bonus || 0),
      overtimePay: Number(form.overtimePay || 0),
      additionalPayment: Number(form.additionalPayment || 0),
      performanceBonus: Number(form.performanceBonus || 0),
      socialSecurityDeduction: Number(form.socialSecurityDeduction || 0),
      unemploymentDeduction: Number(form.unemploymentDeduction || 0),
      incomeTax: Number(form.incomeTax || 0),
      stampTax: Number(form.stampTax || 0),
      payrollMonth: Number(form.payrollMonth),
      payrollYear: Number(form.payrollYear),
      paymentDate: form.paymentDate || null,
      description: form.description,
      status: form.status,
    };

    try {
      setSaving(true);
      await api.put(`/payrolls/${id}`, payload);
      navigate(`/payrolls/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Payroll could not be updated. Please check the information."
      );
    } finally {
      setSaving(false);
    }
  };

  const getPayrollNumber = () => {
    if (!payroll) return "";
    return `PAY-${payroll.payrollYear}-${String(payroll.id).padStart(3, "0")}`;
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="edit-payroll-main">
          <Topbar title="Edit Payroll" subtitle="Update employee payroll information" />
          <div className="edit-payroll-content">
            <p>Loading payroll information...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!payroll) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="edit-payroll-main">
          <Topbar title="Edit Payroll" subtitle="Update employee payroll information" />
          <div className="edit-payroll-content">
            <p className="payroll-error">{error || "Payroll not found."}</p>
            <Link to="/payrolls">Back to Payrolls</Link>
          </div>
        </main>
      </div>
    );
  }

  const status = String(form.status || "PENDING").toUpperCase();

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-payroll-main">
        <Topbar
          title="Edit Payroll"
          subtitle="Update employee payroll information"
        />

        <div className="edit-payroll-content">
          <div className="edit-payroll-top-actions">
            <div className="edit-payroll-breadcrumb">
              <Link to="/payrolls">Payroll</Link>
              <span>/</span>
              <Link to={`/payrolls/${id}`}>Payroll Details</Link>
              <span>/</span>
              <strong>Edit Payroll</strong>
            </div>

            <Link
              to={`/payrolls/${id}`}
              className="edit-payroll-back-btn"
            >
              <ArrowLeft size={16} />
              Back to Payroll Details
            </Link>
          </div>

          <div className="edit-payroll-heading">
            <div>
              <h1>Edit Payroll Record</h1>
              <p>Update the salary and payment details below.</p>
            </div>
            <span className="edit-payroll-id">
              Payroll ID: {getPayrollNumber()}
            </span>
          </div>

          <div className="edit-payroll-status">
            <div>
              <span className="status-indicator"></span>
              <div>
                <strong>Payment Status: {status}</strong>
                <p>Change whether this payroll has been paid.</p>
              </div>
            </div>
            <span className="paid-badge">{status}</span>
          </div>

          {error && <p className="payroll-error">{error}</p>}

          <form className="edit-payroll-form" onSubmit={handleSubmit}>
            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Employee Information</h3>
                <p>Employee details associated with this payroll.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
                  <label>Employee</label>
                  <input
                    type="text"
                    value={`${payroll.employeeName || ""} - ${payroll.employeeNumber || ""}`}
                    readOnly
                  />
                </div>
              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Payroll Period</h3>
                <p>Update the payroll period and payment date.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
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

                <div className="edit-payroll-field">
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

                <div className="edit-payroll-field">
                  <label>Payment Date</label>
                  <input
                    type="date"
                    name="paymentDate"
                    value={form.paymentDate || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className="edit-payroll-field">
                  <label>Payment Status *</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    required
                  >
                    <option value="PENDING">Pending - Not Paid</option>
                    <option value="PAID">Paid</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>

              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Salary Breakdown</h3>
                <p>Review and update earnings and deductions.</p>
              </div>

              <div className="edit-payroll-grid">
                <div className="edit-payroll-field">
                  <label>Gross Salary *</label>
                  <input type="number" name="grossSalary" value={form.grossSalary} onChange={handleChange} min="0.01" step="0.01" required />
                </div>

                <div className="edit-payroll-field">
                  <label>Bonus</label>
                  <input type="number" name="bonus" value={form.bonus} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Overtime Pay</label>
                  <input type="number" name="overtimePay" value={form.overtimePay} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Additional Payment</label>
                  <input type="number" name="additionalPayment" value={form.additionalPayment} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Performance Bonus</label>
                  <input type="number" name="performanceBonus" value={form.performanceBonus} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Social Security Deduction</label>
                  <input type="number" name="socialSecurityDeduction" value={form.socialSecurityDeduction} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Unemployment Deduction</label>
                  <input type="number" name="unemploymentDeduction" value={form.unemploymentDeduction} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Income Tax</label>
                  <input type="number" name="incomeTax" value={form.incomeTax} onChange={handleChange} min="0" step="0.01" />
                </div>

                <div className="edit-payroll-field">
                  <label>Stamp Tax</label>
                  <input type="number" name="stampTax" value={form.stampTax} onChange={handleChange} min="0" step="0.01" />
                </div>
              </div>
            </section>

            <section className="edit-payroll-section">
              <div className="edit-payroll-section-title">
                <h3>Additional Notes</h3>
                <p>Optional information about this payroll record.</p>
              </div>

              <div className="edit-payroll-field">
                <label>Notes</label>
                <textarea
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
            </section>

            <div className="edit-payroll-actions">
              <Link
                to={`/payrolls/${id}`}
                className="edit-payroll-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-payroll-save"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default EditPayroll;
