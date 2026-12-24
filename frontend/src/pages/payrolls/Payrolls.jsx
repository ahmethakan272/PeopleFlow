import "./Payrolls.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";
import {
  DollarSign,
  CheckCircle2,
  Clock3,
  Users,
  Download,
} from "lucide-react";

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));
}

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function getPayrollNumber(payroll) {
  return `PAY-${payroll.payrollYear}-${String(payroll.id).padStart(3, "0")}`;
}

function Payrolls() {
  const [payrolls, setPayrolls] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const payrollsPerPage = 10;

  useEffect(() => {
    const fetchPayrolls = async () => {
      try {
        setLoading(true);

        const response = await api.get("/payrolls");

        setPayrolls(response.data);
        setError("");
      } catch (err) {
        console.error("Payroll loading error:", err.response || err);

        setError(
          err.response?.data?.message ||
            "An error occurred while loading payroll records."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayrolls();
  }, []);

  const filteredPayrolls = useMemo(() => {
    return payrolls.filter((payroll) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        getPayrollNumber(payroll).toLowerCase().includes(searchValue) ||
        String(payroll.id).includes(searchValue) ||
        (payroll.employeeName || "").toLowerCase().includes(searchValue) ||
        (payroll.employeeNumber || "").toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "all" ||
        payroll.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [payrolls, search, selectedStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedStatus]);

  const totalPages = Math.ceil(filteredPayrolls.length / payrollsPerPage);
  const startIndex = (currentPage - 1) * payrollsPerPage;

  const paginatedPayrolls = filteredPayrolls.slice(
    startIndex,
    startIndex + payrollsPerPage
  );

  const startItem =
    filteredPayrolls.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + payrollsPerPage,
    filteredPayrolls.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const totalPayroll = payrolls.reduce(
    (total, payroll) => total + Number(payroll.netSalary || 0),
    0
  );

  const paidPayrolls = payrolls.filter(
    (payroll) => payroll.status === "PAID"
  );

  const pendingPayrolls = payrolls.filter(
    (payroll) => payroll.status === "PENDING"
  );

  const paidAmount = paidPayrolls.reduce(
    (total, payroll) => total + Number(payroll.netSalary || 0),
    0
  );

  const pendingAmount = pendingPayrolls.reduce(
    (total, payroll) => total + Number(payroll.netSalary || 0),
    0
  );

  const employeeCount = new Set(
    payrolls.map((payroll) => payroll.employeeId)
  ).size;

  const paidPercentage =
    totalPayroll > 0
      ? Math.round((paidAmount / totalPayroll) * 100)
      : 0;

  const exportCSV = () => {
    const headers = [
      "Payroll ID",
      "Employee",
      "Employee Number",
      "Gross Salary",
      "Net Salary",
      "Month",
      "Year",
      "Payment Date",
      "Status",
    ];

    const rows = filteredPayrolls.map((payroll) => [
      getPayrollNumber(payroll),
      payroll.employeeName || "",
      payroll.employeeNumber || "",
      payroll.grossSalary || 0,
      payroll.netSalary || 0,
      payroll.payrollMonth || "",
      payroll.payrollYear || "",
      payroll.paymentDate || "",
      payroll.status || "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "payroll-records.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="payroll-main">
        <Topbar
          title="Payroll Management"
          subtitle="Manage employee salaries and payments"
        />

        <section className="payroll-content">
          <div className="payroll-heading">
            <div>
              <h1>Payroll</h1>
              <p>View and manage all employee payroll records.</p>
            </div>

            <Link to="/payrolls/new" className="payroll-primary-btn">
              + Create Payroll
            </Link>
          </div>

          <div className="payroll-stats">
            <div className="payroll-stat-card">
              <div className="payroll-stat-icon blue">
                <DollarSign size={21} />
              </div>
              <div>
                <span>Total Payroll</span>
                <h2>{formatMoney(totalPayroll)}</h2>
                <small>All payroll records</small>
              </div>
            </div>

            <div className="payroll-stat-card">
              <div className="payroll-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Paid Payrolls</span>
                <h2>{formatMoney(paidAmount)}</h2>
                <small>{paidPercentage}% of total</small>
              </div>
            </div>

            <div className="payroll-stat-card">
              <div className="payroll-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <span>Pending Payments</span>
                <h2>{formatMoney(pendingAmount)}</h2>
                <small>{pendingPayrolls.length} pending records</small>
              </div>
            </div>

            <div className="payroll-stat-card">
              <div className="payroll-stat-icon purple">
                <Users size={21} />
              </div>
              <div>
                <span>Employees</span>
                <h2>{employeeCount}</h2>
                <small>Employees with payroll records</small>
              </div>
            </div>
          </div>

          <div className="payroll-table-panel">
            <div className="payroll-table-header">
              <div>
                <h2>Payroll Records</h2>
                <p>Employee salary and payment records</p>
              </div>

              <button
                className="payroll-export-btn"
                onClick={exportCSV}
                disabled={filteredPayrolls.length === 0}
              >
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="payroll-filters">
              <input
                type="text"
                placeholder="Search employee or payroll ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="PAID">Paid</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>

            <div className="payroll-table-wrapper">
              <table className="payroll-table">
                <thead>
                  <tr>
                    <th>Payroll ID</th>
                    <th>Employee</th>
                    <th>Employee Number</th>
                    <th>Net Salary</th>
                    <th>Payment Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7">Loading payroll records...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="7">{error}</td>
                    </tr>
                  ) : filteredPayrolls.length === 0 ? (
                    <tr>
                      <td colSpan="7">No payroll records found.</td>
                    </tr>
                  ) : (
                    paginatedPayrolls.map((payroll) => (
                      <tr key={payroll.id}>
                        <td className="payroll-id">
                          {getPayrollNumber(payroll)}
                        </td>

                        <td>
                          <div className="payroll-employee">
                            <div className="payroll-employee-avatar">
                              {(payroll.employeeName || "E")
                                .split(" ")
                                .map((name) => name[0])
                                .join("")
                                .toUpperCase()}
                            </div>

                            <div>
                              <strong>
                                {payroll.employeeName || "Unknown Employee"}
                              </strong>
                              <span>
                                {payroll.payrollMonth}/{payroll.payrollYear}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>{payroll.employeeNumber || "—"}</td>

                        <td className="payroll-salary">
                          {formatMoney(payroll.netSalary)}
                        </td>

                        <td>{formatDate(payroll.paymentDate)}</td>

                        <td>
                          <span
                            className={`payroll-status ${(payroll.status || "")
                              .toLowerCase()}`}
                          >
                            {payroll.status || "Unknown"}
                          </span>
                        </td>

                        <td>
                          <Link
                            to={`/payrolls/${payroll.id}`}
                            className="payroll-view-btn"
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

            <div className="payroll-pagination">
              <span>
                Showing {startItem}-{endItem} of {filteredPayrolls.length} payroll
                records
              </span>

              {totalPages > 1 && (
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
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Payrolls;
