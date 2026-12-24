
import { useEffect, useState } from "react";
import "./PayrollDetails.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Download, ArrowLeft, Trash2 } from "lucide-react";
import api from "../../api/axios";

function PayrollDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        const response = await api.get(`/payrolls/${id}`);
        setPayroll(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Payroll details could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayroll();
  }, [id]);

  const formatMoney = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Number(value || 0));

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getMonthName = (month) =>
    new Date(2000, Number(month) - 1, 1).toLocaleString("en-US", {
      month: "long",
    });

  const getPayrollNumber = () =>
    `PAY-${payroll.payrollYear}-${String(payroll.id).padStart(3, "0")}`;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this payroll record?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/payrolls/${id}`);
      navigate("/payrolls");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Payroll could not be deleted."
      );
    }
  };

  const handleDownload = () => {
    if (!payroll) return;

    const content = [
      ["Payroll Details", ""],
      ["Payroll Number", getPayrollNumber()],
      ["Employee", payroll.employeeName || ""],
      ["Employee Number", payroll.employeeNumber || ""],
      ["Period", `${getMonthName(payroll.payrollMonth)} ${payroll.payrollYear}`],
      ["Status", payroll.status || ""],
      ["Payment Date", payroll.paymentDate || ""],
      ["Gross Salary", payroll.grossSalary],
      ["Bonus", payroll.bonus],
      ["Overtime Pay", payroll.overtimePay],
      ["Additional Payment", payroll.additionalPayment],
      ["Performance Bonus", payroll.performanceBonus],
      ["Total Income", payroll.totalIncome],
      ["Social Security Deduction", payroll.socialSecurityDeduction],
      ["Unemployment Deduction", payroll.unemploymentDeduction],
      ["Income Tax", payroll.incomeTax],
      ["Stamp Tax", payroll.stampTax],
      ["Total Deduction", payroll.totalDeduction],
      ["Net Salary", payroll.netSalary],
      ["Description", payroll.description || ""],
    ];

    const csv = content
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${getPayrollNumber()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="payroll-details-main">
          <Topbar title="Payroll Management" subtitle="Payroll Details" />
          <section className="payroll-details-content">
            <p>Loading payroll details...</p>
          </section>
        </main>
      </div>
    );
  }

  if (error && !payroll) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="payroll-details-main">
          <Topbar title="Payroll Management" subtitle="Payroll Details" />
          <section className="payroll-details-content">
            <p className="payroll-error">{error}</p>
            <Link to="/payrolls">Back to Payrolls</Link>
          </section>
        </main>
      </div>
    );
  }

  if (!payroll) return null;

  const status = String(payroll.status || "UNKNOWN").toUpperCase();

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="payroll-details-main">
        <Topbar
          title="Payroll Management"
          subtitle="Payroll Details"
        />

        <section className="payroll-details-content">
          <div className="payroll-details-top-actions">
            <div className="payroll-details-breadcrumb">
              <Link to="/payrolls">Payroll</Link>
              <span>/</span>
              <strong>Payroll Details</strong>
            </div>

            <Link to="/payrolls" className="payroll-details-back-btn">
              <ArrowLeft size={16} />
              Back to Payrolls
            </Link>
          </div>

          <div className="payroll-details-heading">
            <div>
              <h1>Payroll Details</h1>
              <p>Review complete salary and payment information.</p>
            </div>

            <div className="payroll-details-actions">
              <button
                type="button"
                className="payroll-details-secondary-btn"
                onClick={handleDownload}
              >
                <Download size={16} />
                Download Payslip
              </button>

              {status !== "PAID" && (
                <Link
                  to={`/payrolls/${id}/edit`}
                  className="payroll-details-primary-btn"
                >
                  Edit Payroll
                </Link>
              )}
            </div>
          </div>

          {error && <p className="payroll-error">{error}</p>}

          <div className="payroll-details-status-card">
            <div>
              <span className="payroll-details-status-label">
                PAYMENT STATUS
              </span>
              <h2>
                <span className="payroll-details-status-dot"></span>
                {status}
              </h2>
              <p>
                {payroll.paymentDate
                  ? `Payment date: ${formatDate(payroll.paymentDate)}`
                  : "Payment date has not been specified."}
              </p>
            </div>

            <div className="payroll-details-period">
              <span>Payroll Period</span>
              <strong>
                {getMonthName(payroll.payrollMonth)} {payroll.payrollYear}
              </strong>
              <small>{getPayrollNumber()}</small>
            </div>
          </div>

          <div className="payroll-details-employee-card">
            <div className="payroll-details-employee-avatar">
              {(payroll.employeeName || "E")
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="payroll-details-employee-info">
              <h2>{payroll.employeeName || "Unknown Employee"}</h2>
              <p>Employee Number: {payroll.employeeNumber || "-"}</p>
              <span>Employee ID: {payroll.employeeId}</span>
            </div>
          </div>

          <div className="payroll-details-summary">
            <div className="payroll-details-summary-card">
              <span>Gross Salary</span>
              <h2>{formatMoney(payroll.grossSalary)}</h2>
              <small>Before deductions</small>
            </div>

            <div className="payroll-details-summary-card">
              <span>Total Income</span>
              <h2 className="positive">
                {formatMoney(payroll.totalIncome)}
              </h2>
              <small>Salary and additional earnings</small>
            </div>

            <div className="payroll-details-summary-card">
              <span>Total Deductions</span>
              <h2 className="negative">
                {formatMoney(payroll.totalDeduction)}
              </h2>
              <small>Taxes and other deductions</small>
            </div>

            <div className="payroll-details-summary-card net">
              <span>Net Salary</span>
              <h2>{formatMoney(payroll.netSalary)}</h2>
              <small>Final payment amount</small>
            </div>
          </div>

          <div className="payroll-details-grid">
            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Earnings Breakdown</h2>
                <span>
                  {getMonthName(payroll.payrollMonth)} {payroll.payrollYear}
                </span>
              </div>

              <div className="payroll-details-line">
                <span>Gross Salary</span>
                <strong>{formatMoney(payroll.grossSalary)}</strong>
              </div>

              <div className="payroll-details-line">
                <span>Bonus</span>
                <strong className="positive">
                  +{formatMoney(payroll.bonus)}
                </strong>
              </div>

              <div className="payroll-details-line">
                <span>Overtime Pay</span>
                <strong className="positive">
                  +{formatMoney(payroll.overtimePay)}
                </strong>
              </div>

              <div className="payroll-details-line">
                <span>Additional Payment</span>
                <strong className="positive">
                  +{formatMoney(payroll.additionalPayment)}
                </strong>
              </div>

              <div className="payroll-details-line">
                <span>Performance Bonus</span>
                <strong className="positive">
                  +{formatMoney(payroll.performanceBonus)}
                </strong>
              </div>

              <div className="payroll-details-total">
                <span>Total Income</span>
                <strong>{formatMoney(payroll.totalIncome)}</strong>
              </div>
            </div>

            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Deductions Breakdown</h2>
                <span>
                  {getMonthName(payroll.payrollMonth)} {payroll.payrollYear}
                </span>
              </div>

              <div className="payroll-details-line">
                <span>Social Security</span>
                <strong className="negative">
                  -{formatMoney(payroll.socialSecurityDeduction)}
                </strong>
              </div>

              <div className="payroll-details-line">
                <span>Unemployment</span>
                <strong className="negative">
                  -{formatMoney(payroll.unemploymentDeduction)}
                </strong>
              </div>

              <div className="payroll-details-line">
                <span>Income Tax</span>
                <strong className="negative">
                  -{formatMoney(payroll.incomeTax)}
                </strong>
              </div>

              <div className="payroll-details-line">
                <span>Stamp Tax</span>
                <strong className="negative">
                  -{formatMoney(payroll.stampTax)}
                </strong>
              </div>

              <div className="payroll-details-total">
                <span>Total Deductions</span>
                <strong>{formatMoney(payroll.totalDeduction)}</strong>
              </div>
            </div>
          </div>

          <div className="payroll-details-bottom-grid">
            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Payment Information</h2>
              </div>

              <div className="payroll-details-info-row">
                <span>Payment Date</span>
                <strong>{formatDate(payroll.paymentDate)}</strong>
              </div>

              <div className="payroll-details-info-row">
                <span>Payroll Status</span>
                <strong>{status}</strong>
              </div>

              <div className="payroll-details-info-row">
                <span>Created At</span>
                <strong>
                  {payroll.createdAt
                    ? new Date(payroll.createdAt).toLocaleString("en-US")
                    : "-"}
                </strong>
              </div>

              <div className="payroll-details-info-row">
                <span>Last Updated</span>
                <strong>
                  {payroll.updatedAt
                    ? new Date(payroll.updatedAt).toLocaleString("en-US")
                    : "-"}
                </strong>
              </div>
            </div>

            <div className="payroll-details-net-card">
              <div className="payroll-details-net-icon">✓</div>
              <span>NET PAYMENT</span>
              <h2>{formatMoney(payroll.netSalary)}</h2>
              <p>
                Net salary for {payroll.employeeName || "this employee"}.
              </p>
              <button
                type="button"
                className="payroll-details-receipt-btn"
                onClick={handleDownload}
              >
                <Download size={16} />
                Download Receipt
              </button>
            </div>
          </div>

          {payroll.description && (
            <div className="payroll-details-panel">
              <div className="payroll-details-panel-heading">
                <h2>Additional Notes</h2>
              </div>
              <p>{payroll.description}</p>
            </div>
          )}

          {JSON.parse(localStorage.getItem("roles") || "[]").includes("ADMIN") && (
            <div className="payroll-details-bottom-actions">
              <button
                type="button"
                className="payroll-delete-button"
                onClick={handleDelete}
              >
                <Trash2 size={16} />
                Delete Payroll
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default PayrollDetails;
