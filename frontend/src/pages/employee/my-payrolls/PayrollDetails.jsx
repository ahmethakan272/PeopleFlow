
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Wallet,
  DollarSign,
  TrendingUp,
  CheckCircle,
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
  const [downloadError, setDownloadError] = useState("");

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/payrolls/my/${id}`);
        setPayroll(response.data);
      } catch (err) {
        console.error("Payroll details could not be loaded:", err);
        setError("Payroll record could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchPayroll();
  }, [id]);

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      setDownloadError("");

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
      console.error("Payroll PDF could not be downloaded:", err);
      setDownloadError("PDF could not be downloaded. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Number(amount || 0));
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "PAID":
        return "Paid";
      case "PENDING":
        return "Pending";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status || "-";
    }
  };

  if (loading) {
    return (
      <div className="employee-payroll-details-page">
        <div className="employee-payroll-not-found">
          <p>Loading payroll details...</p>
        </div>
      </div>
    );
  }

  if (error || !payroll) {
    return (
      <div className="employee-payroll-details-page">
        <div className="employee-payroll-not-found">
          <h2>Payroll Not Found</h2>
          <p>{error || "The payroll record could not be found."}</p>

          <button onClick={() => navigate("/employee/my-payrolls")}>
            <ArrowLeft size={17} />
            Back to My Payroll
          </button>
        </div>
      </div>
    );
  }

  const monthName = payroll.payrollMonth
    ? new Date(2000, payroll.payrollMonth - 1).toLocaleString("en-US", {
        month: "long",
      })
    : "-";

  return (
    <div className="employee-payroll-details-page">
      <div className="employee-payroll-details-header">
        <div>
          <h1>Payroll Details</h1>
          <p>Detailed information about your salary payment.</p>
        </div>

        <div className="employee-payroll-header-actions">
          <button
            type="button"
            className="payroll-details-download-btn"
            onClick={handleDownloadPdf}
            disabled={downloading}
          >
            <Download size={17} />
            {downloading ? "Downloading..." : "Download PDF"}
          </button>

          <button
            className="employee-payroll-back-btn"
            onClick={() => navigate("/employee/my-payrolls")}
          >
            <ArrowLeft size={17} />
            Back
          </button>
        </div>
      </div>

      {downloadError && (
        <p className="employee-payroll-download-error">{downloadError}</p>
      )}

      <div className="employee-payroll-details-card">
        <div className="employee-payroll-details-title">
          <div>
            <span className="employee-payroll-details-id">
              {payroll.id}
            </span>
            <h2>
              {monthName} {payroll.payrollYear} Payroll
            </h2>
          </div>

          <span
            className={`employee-payroll-details-status ${
              payroll.status?.toLowerCase() || ""
            }`}
          >
            {getStatusLabel(payroll.status)}
          </span>
        </div>

        <div className="employee-payroll-details-summary">
          <div className="employee-payroll-summary-icon">
            <Wallet size={25} />
          </div>

          <div>
            <span>Gross Salary</span>
            <h2>{formatCurrency(payroll.grossSalary)}</h2>
          </div>
        </div>

        <div className="employee-payroll-information">
          <h3>Payment Information</h3>

          <div className="employee-payroll-info-grid">
            <div>
              <CalendarDays size={19} />
              <span>Payroll Period</span>
              <strong>
                {monthName} {payroll.payrollYear}
              </strong>
            </div>

            <div>
              <CheckCircle size={19} />
              <span>Payment Date</span>
              <strong>{formatDate(payroll.paymentDate)}</strong>
            </div>

            <div>
              <DollarSign size={19} />
              <span>Employee</span>
              <strong>{payroll.employeeName || "-"}</strong>
            </div>
          </div>
        </div>

        <div className="employee-payroll-breakdown">
          <h3>Salary Breakdown</h3>

          <div className="employee-payroll-breakdown-row">
            <div>
              <Wallet size={18} />
              <span>Gross Salary</span>
            </div>
            <strong>{formatCurrency(payroll.grossSalary)}</strong>
          </div>

          <div className="employee-payroll-breakdown-row positive">
            <div>
              <TrendingUp size={18} />
              <span>Bonus</span>
            </div>
            <strong>+ {formatCurrency(payroll.bonus)}</strong>
          </div>

          <div className="employee-payroll-breakdown-row positive">
            <div>
              <TrendingUp size={18} />
              <span>Overtime Pay</span>
            </div>
            <strong>+ {formatCurrency(payroll.overtimePay)}</strong>
          </div>

          <div className="employee-payroll-breakdown-row positive">
            <div>
              <TrendingUp size={18} />
              <span>Additional Payment</span>
            </div>
            <strong>+ {formatCurrency(payroll.additionalPayment)}</strong>
          </div>

          <div className="employee-payroll-breakdown-total">
            <span>Gross Salary</span>
            <strong>{formatCurrency(payroll.grossSalary)}</strong>
          </div>
        </div>

        {payroll.description && (
          <div className="employee-payroll-information">
            <h3>Description</h3>
            <p>{payroll.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PayrollDetails;
