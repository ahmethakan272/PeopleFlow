import { useState } from "react";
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

import { getPayrolls, getPayrollStats } from "./payrollData";
import "./MyPayrolls.css";

function MyPayrolls() {
  const navigate = useNavigate();

  const [payrolls] = useState(getPayrolls());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const stats = getPayrollStats();

  const filteredPayrolls = payrolls.filter((payroll) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      payroll.id.toLowerCase().includes(search) ||
      payroll.month.toLowerCase().includes(search) ||
      String(payroll.year).includes(search);

    const matchesStatus =
      statusFilter === "All" || payroll.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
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
            <span>Total Net Salary</span>
            <h3>{formatCurrency(stats.totalNetSalary)}</h3>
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
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="employee-payrolls-table-wrapper">
          <table className="employee-payrolls-table">
            <thead>
              <tr>
                <th>Payroll ID</th>
                <th>Period</th>
                <th>Payment Date</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayrolls.length > 0 ? (
                filteredPayrolls.map((payroll) => (
                  <tr key={payroll.id}>
                    <td>{payroll.id}</td>
                    <td>
                      <div className="employee-payroll-period">
                        <CalendarDays size={16} />
                        {payroll.month} {payroll.year}
                      </div>
                    </td>
                    <td>{payroll.paymentDate}</td>
                    <td className="employee-payroll-amount">
                      {formatCurrency(payroll.netSalary)}
                    </td>
                    <td>
                      <span
                        className={`employee-payroll-status ${payroll.status.toLowerCase()}`}
                      >
                        {payroll.status}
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
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="employee-payroll-empty">
                    No payroll records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyPayrolls;