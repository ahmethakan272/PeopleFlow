
import "./MyPayrolls.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";
import {
  Download,
  DollarSign,
  TrendingUp,
  Minus,
  CheckCircle2,
} from "lucide-react";

function MyPayrolls() {
  const [payrolls, setPayrolls] = useState([]);
  const [selectedYear, setSelectedYear] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const payrollsPerPage = 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayrolls = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/payrolls/my");
        setPayrolls(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("My payrolls error:", err);
        setError(
          err.response?.data?.message ||
            "Payroll records could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayrolls();
  }, []);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Number(value || 0));

  const formatMonth = (month, year) =>
    new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const getPayrollNumber = (payroll) =>
    `PAY-${payroll.payrollYear}-${String(payroll.id).padStart(3, "0")}`;

  const getStatusLabel = (status) => {
    if (!status) return "-";
    return status.charAt(0) + status.slice(1).toLowerCase();
  };

  const years = [
    ...new Set(payrolls.map((payroll) => String(payroll.payrollYear))),
  ].sort((a, b) => Number(b) - Number(a));

  const filteredPayrolls = payrolls
    .filter((payroll) =>
      selectedYear === "all"
        ? true
        : String(payroll.payrollYear) === selectedYear
    )
    .sort(
      (a, b) =>
        b.payrollYear - a.payrollYear ||
        b.payrollMonth - a.payrollMonth
    );

  const totalPages = Math.ceil(filteredPayrolls.length / payrollsPerPage);
  const startIndex = (currentPage - 1) * payrollsPerPage;

  const paginatedPayrolls = filteredPayrolls.slice(
    startIndex,
    startIndex + payrollsPerPage
  );

  const startItem = filteredPayrolls.length === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(
    startIndex + payrollsPerPage,
    filteredPayrolls.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const latestPayroll = [...payrolls].sort(
    (a, b) =>
      b.payrollYear - a.payrollYear ||
      b.payrollMonth - a.payrollMonth
  )[0];

  const employeeName = latestPayroll?.employeeName || "Employee";
  const employeeNumber = latestPayroll?.employeeNumber || "-";

  const initials = employeeName
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const totalBonuses = filteredPayrolls.reduce(
    (total, payroll) =>
      total +
      Number(payroll.bonus || 0) +
      Number(payroll.overtimePay || 0) +
      Number(payroll.additionalPayment || 0) +
      Number(payroll.performanceBonus || 0),
    0
  );

  const totalDeductions = filteredPayrolls.reduce(
    (total, payroll) => total + Number(payroll.totalDeduction || 0),
    0
  );

  const netPaid = filteredPayrolls
    .filter((payroll) => payroll.status === "PAID")
    .reduce((total, payroll) => total + Number(payroll.netSalary || 0), 0);

  const monthlyBaseSalary = latestPayroll?.grossSalary || 0;

  const downloadStatement = () => {
    if (filteredPayrolls.length === 0) return;

    const headers = [
      "Payroll Number",
      "Period",
      "Gross Salary",
      "Bonus",
      "Total Deductions",
      "Net Salary",
      "Payment Date",
      "Status",
    ];

    const rows = filteredPayrolls.map((payroll) => [
      getPayrollNumber(payroll),
      formatMonth(payroll.payrollMonth, payroll.payrollYear),
      payroll.grossSalary,
      Number(payroll.bonus || 0) +
        Number(payroll.overtimePay || 0) +
        Number(payroll.additionalPayment || 0) +
        Number(payroll.performanceBonus || 0),
      payroll.totalDeduction,
      payroll.netSalary,
      payroll.paymentDate || "",
      payroll.status,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `My-Payroll-Statement-${
      selectedYear === "all" ? "All-Years" : selectedYear
    }.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="my-payroll-main">
        <Topbar
          title="My Payrolls"
          subtitle="View your salary and payment history"
        />

        <section className="my-payroll-content">
          <div className="my-payroll-heading">
            <div>
              <h1>My Payrolls</h1>
              <p>Review your monthly salary details and payment history.</p>
            </div>

            <button
              className="my-payroll-download-btn"
              onClick={downloadStatement}
              disabled={filteredPayrolls.length === 0}
            >
              <Download size={16} />
              Download Statement
            </button>
          </div>

          {loading ? (
            <p>Loading your payroll records...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <>
              <div className="my-payroll-profile-card">
                <div className="my-payroll-avatar">{initials || "E"}</div>

                <div className="my-payroll-employee-info">
                  <h2>{employeeName}</h2>
                  <p>Employee Payroll Information</p>
                  <span>Employee ID: {employeeNumber}</span>
                </div>

                <div className="my-payroll-period">
                  <span>Current Payroll Period</span>
                  <strong>
                    {latestPayroll
                      ? formatMonth(
                          latestPayroll.payrollMonth,
                          latestPayroll.payrollYear
                        )
                      : "-"}
                  </strong>
                </div>
              </div>

              <div className="my-payroll-stats">
                <div className="my-payroll-stat-card">
                  <div className="my-payroll-stat-icon blue">
                    <DollarSign size={21} />
                  </div>
                  <div>
                    <span>Monthly Base Salary</span>
                    <h2>{formatCurrency(monthlyBaseSalary)}</h2>
                    <small>Before deductions</small>
                  </div>
                </div>

                <div className="my-payroll-stat-card">
                  <div className="my-payroll-stat-icon green">
                    <TrendingUp size={21} />
                  </div>
                  <div>
                    <span>Total Bonuses</span>
                    <h2>{formatCurrency(totalBonuses)}</h2>
                    <small>
                      {selectedYear === "all" ? "All years total" : `${selectedYear} total`}
                    </small>
                  </div>
                </div>

                <div className="my-payroll-stat-card">
                  <div className="my-payroll-stat-icon orange">
                    <Minus size={21} />
                  </div>
                  <div>
                    <span>Total Deductions</span>
                    <h2>{formatCurrency(totalDeductions)}</h2>
                    <small>
                      {selectedYear === "all" ? "All years total" : `${selectedYear} total`}
                    </small>
                  </div>
                </div>

                <div className="my-payroll-stat-card">
                  <div className="my-payroll-stat-icon purple">
                    <CheckCircle2 size={21} />
                  </div>
                  <div>
                    <span>Net Paid</span>
                    <h2>{formatCurrency(netPaid)}</h2>
                    <small>Paid payrolls only</small>
                  </div>
                </div>
              </div>

              <div className="my-payroll-table-panel">
                <div className="my-payroll-table-header">
                  <div>
                    <h2>Payment History</h2>
                    <p>Your salary payments</p>
                  </div>

                  <select
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(e.target.value);
                      setCurrentPage(1);
                    }}
                  >
                    <option value="all">All Years</option>
                    {years.map((year) => (
                      <option key={year} value={year}>
                        Year: {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="my-payroll-table-wrapper">
                  <table className="my-payroll-table">
                    <thead>
                      <tr>
                        <th>Payroll Period</th>
                        <th>Base Salary</th>
                        <th>Bonus</th>
                        <th>Deductions</th>
                        <th>Net Salary</th>
                        <th>Payment Date</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredPayrolls.length === 0 ? (
                        <tr>
                          <td colSpan="8">
                            No payroll records found.
                          </td>
                        </tr>
                      ) : (
                        paginatedPayrolls.map((payroll) => (
                          <tr key={payroll.id}>
                            <td>
                              <strong className="my-payroll-month">
                                {formatMonth(
                                  payroll.payrollMonth,
                                  payroll.payrollYear
                                )}
                              </strong>
                              <span className="my-payroll-id">
                                {getPayrollNumber(payroll)}
                              </span>
                            </td>

                            <td>{formatCurrency(payroll.grossSalary)}</td>

                            <td className="my-payroll-bonus">
                              {formatCurrency(
                                Number(payroll.bonus || 0) +
                                  Number(payroll.overtimePay || 0) +
                                  Number(payroll.additionalPayment || 0) +
                                  Number(payroll.performanceBonus || 0)
                              )}
                            </td>

                            <td className="my-payroll-deduction">
                              {formatCurrency(payroll.totalDeduction)}
                            </td>

                            <td className="my-payroll-net">
                              {formatCurrency(payroll.netSalary)}
                            </td>

                            <td>{formatDate(payroll.paymentDate)}</td>

                            <td>
                              <span
                                className={`my-payroll-status ${String(
                                  payroll.status || ""
                                ).toLowerCase()}`}
                              >
                                {getStatusLabel(payroll.status)}
                              </span>
                            </td>

                            <td>
                              <Link
                                to={`/my-payrolls/${payroll.id}`}
                                className="my-payroll-view-btn"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {filteredPayrolls.length > 0 && (
                  <div className="my-payroll-pagination">
                    <span>
                      Showing {startItem}-{endItem} of{" "}
                      {filteredPayrolls.length} payroll records
                    </span>

                    <div className="pagination-controls">
                      <button
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>

                      {Array.from({ length: totalPages }, (_, index) => (
                        <button
                          key={index + 1}
                          className={currentPage === index + 1 ? "active" : ""}
                          onClick={() => goToPage(index + 1)}
                        >
                          {index + 1}
                        </button>
                      ))}

                      <button
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={
                          currentPage === totalPages || totalPages === 0
                        }
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default MyPayrolls;
