import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  DollarSign,
  CalendarDays,
  User,
  Clock,
  Download,
} from "lucide-react";
import api from "../../../api/axios";
import "./PayrollDetails.css";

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
        setLoading(true);
        setError("");

        const response = await api.get(`/payrolls/my/${id}`);
        setPayroll(response.data);
      } catch (err) {
        console.error("Failed to fetch payroll details:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load payroll details."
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

      const response = await api.get(`/payrolls/my/${id}/pdf`, {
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

  const formatCurrency = (amount) => {
    if (amount == null) return "—";

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Number(amount));
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatDateTime = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-GB");
  };

  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .toLowerCase()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const getStatusClass = (status) => {
    return (status || "unknown").toLowerCase().replaceAll("_", "-");
  };

  if (loading) {
    return (
      <div className="payroll-details-page">
        <p>Loading payroll details...</p>
      </div>
    );
  }

  if (error && !payroll) {
    return (
      <div className="payroll-details-page">
        <h2>{error}</h2>
        <button
          className="payroll-back-btn"
          onClick={() => navigate("/manager/my-payrolls")}
        >
          <ArrowLeft size={17} />
          Back to Payrolls
        </button>
      </div>
    );
  }

  if (!payroll) return null;

  return (
    <div className="payroll-details-page">
      <div className="payroll-details-header">
        <div>
          <h1>Payroll Details</h1>
          <p>Detailed salary and payment information.</p>
        </div>

        <div className="payroll-details-header-actions">
          <button
            className="payroll-back-btn"
            onClick={() => navigate("/manager/my-payrolls")}
          >
            <ArrowLeft size={17} />
            Back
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

      {error && <p className="payroll-form-error">{error}</p>}

      <div className="payroll-details-card">
        <div className="payroll-details-title">
          <div className="payroll-details-icon">
            <DollarSign size={25} />
          </div>

          <div className="payroll-title-info">
            <h2>{payroll.employeeName || "My Payroll"}</h2>
            <span>Payroll #{payroll.id}</span>
          </div>

          <span
            className={`payroll-status ${getStatusClass(payroll.status)}`}
          >
            {formatStatus(payroll.status)}
          </span>
        </div>

        <div className="payroll-details-grid">
          <div className="payroll-detail-item">
            <User size={18} />
            <span>Employee ID</span>
            <strong>{payroll.employeeNumber || payroll.employeeId || "—"}</strong>
          </div>

          <div className="payroll-detail-item">
            <CalendarDays size={18} />
            <span>Payroll Period</span>
            <strong>
              {payroll.payrollMonth}/{payroll.payrollYear}
            </strong>
          </div>

          <div className="payroll-detail-item">
            <CalendarDays size={18} />
            <span>Payment Date</span>
            <strong>{formatDate(payroll.paymentDate)}</strong>
          </div>

          <div className="payroll-detail-item">
            <Clock size={18} />
            <span>Created At</span>
            <strong>{formatDateTime(payroll.createdAt)}</strong>
          </div>

          <div className="payroll-detail-item">
            <Clock size={18} />
            <span>Last Updated</span>
            <strong>{formatDateTime(payroll.updatedAt)}</strong>
          </div>
        </div>

        <div className="payroll-salary-section">
          <h3>Salary Breakdown</h3>

          <div className="salary-row">
            <span>Gross Salary</span>
            <strong>{formatCurrency(payroll.grossSalary)}</strong>
          </div>

          <div className="salary-row">
            <span>Bonus</span>
            <strong className="salary-positive">
              +{formatCurrency(payroll.bonus)}
            </strong>
          </div>

          <div className="salary-row">
            <span>Overtime Pay</span>
            <strong className="salary-positive">
              +{formatCurrency(payroll.overtimePay)}
            </strong>
          </div>

          <div className="salary-row">
            <span>Additional Payment</span>
            <strong className="salary-positive">
              +{formatCurrency(payroll.additionalPayment)}
            </strong>
          </div>
        </div>

        {payroll.description && (
          <div className="payroll-salary-section">
            <h3>Description</h3>
            <p>{payroll.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PayrollDetails;
