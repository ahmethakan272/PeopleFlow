import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

import "./PayrollReports.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import api from "../../api/axios";

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

const getArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const getNetSalary = (payroll) =>
  Number(payroll.netSalary) || 0;

const getTotalDeduction = (payroll) => {
  if (payroll.totalDeduction != null) {
    return Number(payroll.totalDeduction) || 0;
  }

  return (
    (Number(payroll.socialSecurityDeduction) || 0) +
    (Number(payroll.unemploymentDeduction) || 0) +
    (Number(payroll.incomeTax) || 0) +
    (Number(payroll.stampTax) || 0)
  );
};

const getPayrollStatus = (status) => {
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

function PayrollReports() {
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(
    String(currentYear)
  );
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const payrollsPerPage = 10;

  const [payrolls, setPayrolls] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayrollReports = async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        api.get("/payrolls"),
        api.get("/employees"),
        api.get("/departments"),
      ]);

      const [payrollResult, employeeResult, departmentResult] = results;

      let failedCount = 0;

      if (payrollResult.status === "fulfilled") {
        setPayrolls(getArray(payrollResult.value.data));
      } else {
        failedCount++;
      }

      if (employeeResult.status === "fulfilled") {
        setEmployees(getArray(employeeResult.value.data));
      } else {
        failedCount++;
      }

      if (departmentResult.status === "fulfilled") {
        setDepartments(getArray(departmentResult.value.data));
      } else {
        failedCount++;
      }

      if (failedCount === 3) {
        setError(
          "Payroll reports could not be loaded. Please check your connection and permissions."
        );
      } else if (failedCount > 0) {
        setError(
          "Some report data could not be loaded. Check your account permissions."
        );
      }

      setLoading(false);
    };

    fetchPayrollReports();
  }, []);

  const yearPayrolls = payrolls.filter(
    (payroll) => Number(payroll.payrollYear) === Number(selectedYear)
  );

  const totalPayroll = yearPayrolls.reduce(
    (total, payroll) => total + getNetSalary(payroll),
    0
  );

  const paidPayrolls = yearPayrolls.filter(
    (payroll) => payroll.status === "PAID"
  );

  const pendingPayrolls = yearPayrolls.filter(
    (payroll) => payroll.status === "PENDING"
  );

  const paidAmount = paidPayrolls.reduce(
    (total, payroll) => total + getNetSalary(payroll),
    0
  );

  const pendingAmount = pendingPayrolls.reduce(
    (total, payroll) => total + getNetSalary(payroll),
    0
  );

  const averageSalary = yearPayrolls.length
    ? totalPayroll / yearPayrolls.length
    : 0;

  const paidPercentage = totalPayroll
    ? (paidAmount / totalPayroll) * 100
    : 0;

  const monthlyPayroll = Array.from(
    { length: 12 },
    (_, index) => {
      const month = index + 1;

      const amount = yearPayrolls
        .filter(
          (payroll) => Number(payroll.payrollMonth) === month
        )
        .reduce(
          (total, payroll) => total + getNetSalary(payroll),
          0
        );

      return {
        month: new Date(2000, index, 1).toLocaleDateString("en-US", {
          month: "short",
        }),
        amount: Number(amount.toFixed(2)),
      };
    }
  );

  const getEmployee = (employeeId) =>
    employees.find(
      (employee) => Number(employee.id) === Number(employeeId)
    );

  const departmentPayroll = departments
    .map((department) => {
      const amount = yearPayrolls
        .filter((payroll) => {
          const employee = getEmployee(payroll.employeeId);

          return (
            Number(employee?.departmentId) === Number(department.id)
          );
        })
        .reduce(
          (total, payroll) => total + getNetSalary(payroll),
          0
        );

      return {
        department: department.name,
        amount: Number(amount.toFixed(2)),
      };
    })
    .filter((department) => department.amount > 0);

  const paymentStatus = [
    {
      name: "Paid",
      value: paidPayrolls.length,
    },
    {
      name: "Pending",
      value: pendingPayrolls.length,
    },
    {
      name: "Cancelled",
      value: yearPayrolls.filter(
        (payroll) => payroll.status === "CANCELLED"
      ).length,
    },
  ];

  const filteredPayrolls = yearPayrolls
    .filter((payroll) => {
      if (selectedStatus === "all") return true;

      return payroll.status === selectedStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(
        a.paymentDate || a.createdAt || 0
      ).getTime();

      const dateB = new Date(
        b.paymentDate || b.createdAt || 0
      ).getTime();

      return dateB - dateA;
    });

  // Pagination
  const totalPages = Math.ceil(
    filteredPayrolls.length / payrollsPerPage
  );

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

  const exportReport = () => {
    const rows = [
      ["Payroll Reports"],
      ["Year", selectedYear],
      [],
      ["Total Payroll (Net Salary)", totalPayroll],
      ["Paid Amount (Net Salary)", paidAmount],
      ["Pending Payments (Net Salary)", pendingAmount],
      ["Average Net Salary", averageSalary],
      [],
      ["Monthly Payroll Trend"],
      ["Month", "Net Salary"],
      ...monthlyPayroll.map((item) => [
        item.month,
        item.amount,
      ]),
      [],
      ["Department Payroll"],
      ["Department", "Net Salary"],
      ...departmentPayroll.map((item) => [
        item.department,
        item.amount,
      ]),
      [],
      ["Payment Status"],
      ["Status", "Payroll Count"],
      ...paymentStatus.map((item) => [
        item.name,
        item.value,
      ]),
      [],
      [
        "Payroll ID",
        "Employee",
        "Department",
        "Base Salary",
        "Bonus",
        "Deductions",
        "Net Salary",
        "Status",
      ],
      ...filteredPayrolls.map((payroll) => {
        const employee = getEmployee(payroll.employeeId);

        const department = departments.find(
          (item) =>
            Number(item.id) === Number(employee?.departmentId)
        );

        return [
          `PAY-${payroll.payrollYear}-${String(payroll.id).padStart(4, "0")}`,
          payroll.employeeName || "-",
          department?.name || "Unassigned",
          payroll.grossSalary,
          (Number(payroll.bonus) || 0) +
            (Number(payroll.performanceBonus) || 0),
          getTotalDeduction(payroll),
          getNetSalary(payroll),
          getPayrollStatus(payroll.status),
        ];
      }),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `PeopleFlow-Payroll-Reports-${selectedYear}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="payroll-reports-main">
        <Topbar
          title="Payroll Reports"
          subtitle="Payroll expenses and payment analytics"
        />

        <div className="payroll-reports-content">
          <Link to="/reports" className="report-back-button">
            ← Back to Reports
          </Link>

          <div className="payroll-report-heading">
            <div>
              <h1>Payroll Reports</h1>
              <p>
                Analyze salary expenses, payments and payroll distribution.
              </p>
            </div>

            <div className="payroll-report-actions">
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  setCurrentPage(1);
                }}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <option
                    key={currentYear - index}
                    value={String(currentYear - index)}
                  >
                    {currentYear - index}
                  </option>
                ))}
              </select>

              <button
                className="payroll-report-export-button"
                onClick={exportReport}
                disabled={loading}
              >
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>

          {error && (
            <p className="payroll-report-error">{error}</p>
          )}

          <section className="payroll-report-stats">
            <div className="payroll-report-stat">
              <span>Total Payroll</span>
              <h2>
                {loading ? "..." : formatCurrency(totalPayroll)}
              </h2>
              <small>Selected year's total net salary</small>
            </div>

            <div className="payroll-report-stat">
              <span>Paid Amount</span>
              <h2>
                {loading ? "..." : formatCurrency(paidAmount)}
              </h2>
              <small>
                {paidPercentage.toFixed(1)}% of total payroll
              </small>
            </div>

            <div className="payroll-report-stat">
              <span>Pending Payments</span>
              <h2>
                {loading ? "..." : formatCurrency(pendingAmount)}
              </h2>
              <small className="payroll-orange">
                Awaiting payment
              </small>
            </div>

            <div className="payroll-report-stat">
              <span>Average Net Salary</span>
              <h2>
                {loading ? "..." : formatCurrency(averageSalary)}
              </h2>
              <small>Average net salary per payroll record</small>
            </div>
          </section>

          <section className="payroll-report-charts">
            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Monthly Payroll Trend</h3>
                <p>Total net salary by month</p>
              </div>

              <div className="payroll-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={monthlyPayroll}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => formatCurrency(value)}
                    />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Payroll by Department</h3>
                <p>Department net salary distribution</p>
              </div>

              <div className="payroll-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentPayroll}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="department"
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => formatCurrency(value)}
                    />
                    <Bar
                      dataKey="amount"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Payment Status</h3>
                <p>Distribution of payroll records</p>
              </div>

              <div className="payroll-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={paymentStatus}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {paymentStatus.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Payroll Cost Breakdown</h3>
                <p>Overview of net salary components</p>
              </div>

              <div className="payroll-breakdown">
                <div className="breakdown-item">
                  <div>
                    <span>Base Salaries</span>
                    <strong>
                      {formatCurrency(
                        yearPayrolls.reduce(
                          (total, payroll) =>
                            total + (Number(payroll.grossSalary) || 0),
                          0
                        )
                      )}
                    </strong>
                  </div>
                  <div className="breakdown-track">
                    <div
                      className="breakdown-fill base"
                      style={{
                        width:
                          totalPayroll > 0
                            ? `${(yearPayrolls.reduce(
                                (total, payroll) =>
                                  total + (Number(payroll.grossSalary) || 0),
                                0
                              ) / totalPayroll) * 100}%`
                            : "0%",
                      }}
                    />
                  </div>
                </div>

                <div className="breakdown-item">
                  <div>
                    <span>Total Deductions</span>
                    <strong>
                      {formatCurrency(
                        yearPayrolls.reduce(
                          (total, payroll) =>
                            total + getTotalDeduction(payroll),
                          0
                        )
                      )}
                    </strong>
                  </div>
                  <div className="breakdown-track">
                    <div
                      className="breakdown-fill bonus"
                      style={{
                        width:
                          totalPayroll > 0
                            ? `${(yearPayrolls.reduce(
                                (total, payroll) =>
                                  total + getTotalDeduction(payroll),
                                0
                              ) / totalPayroll) * 100}%`
                            : "0%",
                      }}
                    />
                  </div>
                </div>

                <div className="breakdown-item">
                  <div>
                    <span>Net Salary</span>
                    <strong>{formatCurrency(totalPayroll)}</strong>
                  </div>
                  <div className="breakdown-track">
                    <div
                      className="breakdown-fill overtime"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="payroll-report-panel payroll-table-panel">
            <div className="payroll-panel-heading">
              <div>
                <h3>Recent Payroll Records</h3>
                <p>Employee payroll payment details</p>
              </div>

              <div className="payroll-table-actions">
                <select
                  value={selectedStatus}
                  onChange={(e) => {
                    setSelectedStatus(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">All Statuses</option>
                  <option value="PAID">Paid</option>
                  <option value="PENDING">Pending</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>

                <Link to="/payrolls" className="payroll-view-all-button">
                  View All
                </Link>
              </div>
            </div>

            <div className="payroll-report-table-wrapper">
              <table className="payroll-report-table">
                <thead>
                  <tr>
                    <th>Payroll ID</th>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Base Salary</th>
                    <th>Bonus</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="8" className="payroll-no-results">
                        Loading payroll records...
                      </td>
                    </tr>
                  ) : filteredPayrolls.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="payroll-no-results">
                        No payroll records found for this year and status.
                      </td>
                    </tr>
                  ) : (
                    paginatedPayrolls.map((payroll) => {
                      const employee = getEmployee(payroll.employeeId);

                      const department = departments.find(
                        (item) =>
                          Number(item.id) ===
                          Number(employee?.departmentId)
                      );

                      const payrollNumber = `PAY-${payroll.payrollYear}-${String(
                        payroll.id
                      ).padStart(4, "0")}`;

                      return (
                        <tr key={payroll.id}>
                          <td>{payrollNumber}</td>
                          <td className="payroll-employee-name">
                            {payroll.employeeName || "-"}
                          </td>
                          <td>{department?.name || "Unassigned"}</td>
                          <td>{formatCurrency(payroll.grossSalary)}</td>
                          <td>
                            {formatCurrency(
                              (Number(payroll.bonus) || 0) +
                                (Number(payroll.performanceBonus) || 0)
                            )}
                          </td>
                          <td>
                            {formatCurrency(getTotalDeduction(payroll))}
                          </td>
                          <td className="payroll-net">
                            {formatCurrency(getNetSalary(payroll))}
                          </td>
                          <td>
                            <span
                              className={`payroll-status ${String(
                                payroll.status || ""
                              ).toLowerCase()}`}
                            >
                              {getPayrollStatus(payroll.status)}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {!loading && !error && (
              <div className="payroll-report-pagination">
                <span>
                  Showing {startItem}-{endItem} of {filteredPayrolls.length} payroll records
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
                    disabled={currentPage === totalPages || totalPages === 0}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default PayrollReports;
