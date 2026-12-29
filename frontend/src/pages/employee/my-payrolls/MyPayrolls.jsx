import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  DollarSign,
  CheckCircle,
  Clock,
  Search,
  Eye,
  CalendarDays,
} from "lucide-react";

import api from "../../../api/axios";
import "./MyPayrolls.css";

function MyPayrolls() {
  const navigate = useNavigate();

  const [payrolls, setPayrolls] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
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
        console.error("Payrolls could not be loaded:", err);
        setError("Payroll records could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPayrolls();
  }, []);

  const stats = useMemo(() => ({
    totalPayments: payrolls.length,
    totalGrossSalary: payrolls.reduce(
      (total, payroll) => total + Number(payroll.grossSalary || 0),
      0
    ),
    paidPayments: payrolls.filter(
      (payroll) => payroll.status === "PAID"
    ).length,
    pendingPayments: payrolls.filter(
      (payroll) => payroll.status === "PENDING"
    ).length,
  }), [payrolls]);

  const filteredPayrolls = payrolls.filter((payroll) => {
    const search = searchTerm.toLowerCase();

    const monthName = payroll.payrollMonth
      ? new Date(2000, payroll.payrollMonth - 1).toLocaleString("en-US", {
          month: "long",
        })
      : "";

    const matchesSearch =
      String(payroll.id).toLowerCase().includes(search) ||
      monthName.toLowerCase().includes(search) ||
      String(payroll.payrollYear || "").includes(search);

    const matchesStatus =
      statusFilter === "All" || payroll.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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

  return (
    <div className="employee-payrolls-page">
      <div className="employee-payrolls-header">
        <div>
          <h1>My Payroll</h1>
          <p>View your salary payments and payroll history.</p>
        </div>
      </div>

      <div className="employee-payroll-stats">
        <div className="employee-payroll-stat-card">
          <div className="employee-payroll-stat-icon blue">
            <Wallet size={22} />
          </div>
          <div>
            <span>Total Payments</span>
            <h3>{stats.totalPayments}</h3>
          </div>
        </div>

        <div className="employee-payroll-stat-card">
          <div className="employee-payroll-stat-icon green">
            <DollarSign size={22} />
          </div>
          <div>
            <span>Total Gross Salary</span>
            <h3>{formatCurrency(stats.totalGrossSalary)}</h3>
          </div>
        </div>

        <div className="employee-payroll-stat-card">
          <div className="employee-payroll-stat-icon emerald">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Paid Payments</span>
            <h3>{stats.paidPayments}</h3>
          </div>
        </div>

        <div className="employee-payroll-stat-card">
          <div className="employee-payroll-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending Payments</span>
            <h3>{stats.pendingPayments}</h3>
          </div>
        </div>
      </div>

      <div className="employee-payrolls-card">
        <div className="employee-payrolls-card-header">
          <div>
            <h2>Payroll History</h2>
            <p>All your salary payment records.</p>
          </div>
        </div>

        <div className="employee-payrolls-toolbar">
          <div className="employee-payroll-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by payroll ID, month or year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="PAID">Paid</option>
            <option value="PENDING">Pending</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="employee-payrolls-table-wrapper">
          {loading ? (
            <p className="employee-payroll-empty">Loading payroll records...</p>
          ) : error ? (
            <p className="employee-payroll-empty">{error}</p>
          ) : (
            <table className="employee-payrolls-table">
              <thead>
                <tr>
                  <th>Payroll ID</th>
                  <th>Period</th>
                  <th>Payment Date</th>
                  <th>Gross Salary</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayrolls.length > 0 ? (
                  filteredPayrolls.map((payroll) => {
                    const monthName = payroll.payrollMonth
                      ? new Date(
                          2000,
                          payroll.payrollMonth - 1
                        ).toLocaleString("en-US", { month: "long" })
                      : "-";

                    return (
                      <tr key={payroll.id}>
                        <td>{payroll.id}</td>

                        <td>
                          <div className="employee-payroll-period">
                            <CalendarDays size={16} />
                            {monthName} {payroll.payrollYear}
                          </div>
                        </td>

                        <td>{formatDate(payroll.paymentDate)}</td>

                        <td className="employee-payroll-amount">
                          {formatCurrency(payroll.grossSalary)}
                        </td>

                        <td>
                          <span
                            className={`employee-payroll-status ${getStatusLabel(
                              payroll.status
                            ).toLowerCase()}`}
                          >
                            {getStatusLabel(payroll.status)}
                          </span>
                        </td>

                        <td>
                          <button
                            className="employee-payroll-view-btn"
                            onClick={() =>
                              navigate(`/employee/my-payrolls/${payroll.id}`)
                            }
                          >
                            <Eye size={16} />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="employee-payroll-empty">
                      No payroll records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyPayrolls;
