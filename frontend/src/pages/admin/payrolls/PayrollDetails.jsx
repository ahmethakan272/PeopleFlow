
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  User,
  CalendarDays,
  DollarSign,
  TrendingUp,
  Clock,
  Wallet,
  FileText,
  Download,
} from "lucide-react";
import api from "../../../api/axios";
import "./PayrollDetails.css";

const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
}

function formatDate(value) {
  if (!value) return "-";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PayrollDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        const response = await api.get(`/payrolls/${id}`);
        setPayroll(response.data);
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

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);

      const response = await api.get(`/payrolls/${id}/pdf`, {
        responseType: "blob",
      });

      const pdfBlob = new Blob([response.data], {
        type: "application/pdf",
      });

      const downloadUrl = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = `payroll-${id}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error("Payroll PDF download failed:", err);
      setError("Payroll PDF could not be downloaded.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="payroll-details-page">
        <h2>Loading payroll details...</h2>
      </div>
    );
  }

  if (!payroll) {
    return (
      <div className="payroll-details-page">
        <h2>Payroll record not found.</h2>
        {error && <p className="payroll-form-error">{error}</p>}

        <button
          type="button"
          className="payroll-details-back-btn"
          onClick={() => navigate("/admin/payrolls")}
        >
          <ArrowLeft size={17} />
          Back to Payrolls
        </button>
      </div>
    );
  }

  const paymentStatus = payroll.status || "PENDING";

  const statusLabels = {
    PENDING: "Pending",
    PAID: "Paid",
    CANCELLED: "Cancelled",
  };

  const statusClass = {
    PENDING: "pending",
    PAID: "paid",
    CANCELLED: "cancelled",
  };

  const totalPayment =
    Number(payroll.grossSalary || 0) +
    Number(payroll.bonus || 0) +
    Number(payroll.overtimePay || 0) +
    Number(payroll.additionalPayment || 0);

  return (
    <div className="payroll-details-page">
      <div className="payroll-details-header">
        <div>
          <h1>Payroll Details</h1>
          <p>View complete employee payroll information.</p>
        </div>

        <div className="payroll-details-header-actions">
          <button
            type="button"
            className="payroll-details-back-btn"
            onClick={() => navigate("/admin/payrolls")}
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button
            type="button"
            className="payroll-details-edit-btn"
            onClick={() =>
              navigate(`/admin/payrolls/${payroll.id}/edit`)
            }
          >
            <Pencil size={16} />
            Edit Payroll
          </button>

          <button
            type="button"
            className="payroll-details-download-btn"
            onClick={handleDownloadPdf}
            disabled={downloading}
          >
            <Download size={16} />
            {downloading ? "Downloading..." : "Download PDF"}
          </button>
        </div>
      </div>

      {error && (
        <p className="payroll-form-error">{error}</p>
      )}

      <div className="payroll-details-card">
        <div className="payroll-details-profile">
          <div className="payroll-details-avatar">
            {payroll.employeeName?.charAt(0)?.toUpperCase() || "E"}
          </div>

          <div className="payroll-details-profile-info">
            <h2>{payroll.employeeName || "Unknown Employee"}</h2>
            <p>Employee No: {payroll.employeeNumber || "-"}</p>
          </div>

          <span
            className={`payroll-details-status ${
              statusClass[paymentStatus] || "pending"
            }`}
          >
            {statusLabels[paymentStatus] || paymentStatus}
          </span>
        </div>

        <div className="payroll-details-section">
          <h3>Employee Information</h3>

          <div className="payroll-details-grid">
            <div className="payroll-detail-item">
              <User size={18} />
              <div>
                <span>Employee Name</span>
                <strong>{payroll.employeeName || "-"}</strong>
              </div>
            </div>

            <div className="payroll-detail-item">
              <User size={18} />
              <div>
                <span>Employee Number</span>
                <strong>{payroll.employeeNumber || "-"}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="payroll-details-section">
          <h3>Payment Period</h3>

          <div className="payroll-details-grid">
            <div className="payroll-detail-item">
              <CalendarDays size={18} />
              <div>
                <span>Payroll Period</span>
                <strong>
                  {monthNames[Number(payroll.payrollMonth) - 1] || "-"}{" "}
                  {payroll.payrollYear}
                </strong>
              </div>
            </div>

            <div className="payroll-detail-item">
              <CalendarDays size={18} />
              <div>
                <span>Payment Date</span>
                <strong>{formatDate(payroll.paymentDate)}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="payroll-details-section">
          <h3>Salary Breakdown</h3>

          <div className="payroll-salary-breakdown">
            <div className="payroll-salary-row">
              <div>
                <DollarSign size={18} />
                <span>Gross Salary</span>
              </div>
              <strong>{formatCurrency(payroll.grossSalary)}</strong>
            </div>

            <div className="payroll-salary-row bonus">
              <div>
                <TrendingUp size={18} />
                <span>Bonus</span>
              </div>
              <strong>+ {formatCurrency(payroll.bonus)}</strong>
            </div>

            <div className="payroll-salary-row">
              <div>
                <Clock size={18} />
                <span>Overtime Pay</span>
              </div>
              <strong>+ {formatCurrency(payroll.overtimePay)}</strong>
            </div>

            <div className="payroll-salary-row bonus">
              <div>
                <TrendingUp size={18} />
                <span>Additional Payment</span>
              </div>
              <strong>+ {formatCurrency(payroll.additionalPayment)}</strong>
            </div>

            <div className="payroll-salary-total">
              <div>
                <Wallet size={19} />
                <span>Total Payment</span>
              </div>
              <strong>{formatCurrency(totalPayment)}</strong>
            </div>
          </div>
        </div>

        {payroll.description && (
          <div className="payroll-details-section">
            <h3>Description</h3>

            <div className="payroll-detail-item">
              <FileText size={18} />
              <div>
                <span>Additional Information</span>
                <strong>{payroll.description}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PayrollDetails;
