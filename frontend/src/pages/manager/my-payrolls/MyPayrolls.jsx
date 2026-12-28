import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DollarSign, CheckCircle, Clock, Search, Eye } from "lucide-react";
import { getPayrolls, getPayrollStats } from "./payrollData";
import "./MyPayrolls.css";

function MyPayrolls() {
  const navigate = useNavigate();
  const [payrolls] = useState(getPayrolls);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const stats = getPayrollStats();

  const filteredPayrolls = payrolls.filter((payroll) => {
    const matchesSearch =
      payroll.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payroll.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payroll.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || payroll.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <div className="my-payrolls-page">
      <div className="my-payrolls-header">
        <div>
          <h1>My Payroll</h1>
          <p>View employee payroll records and payment information.</p>
        </div>
      </div>

      <div className="payroll-stats">
        <div className="payroll-stat-card">
          <div className="payroll-stat-icon blue">
            <DollarSign size={22} />
          </div>
          <div>
            <span>Total Payrolls</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="payroll-stat-card">
          <div className="payroll-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Paid</span>
            <h3>{stats.paid}</h3>
          </div>
        </div>

        <div className="payroll-stat-card">
          <div className="payroll-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending</span>
            <h3>{stats.pending}</h3>
          </div>
        </div>
      </div>

      <div className="payroll-list-card">
        <div className="payroll-list-toolbar">
          <div className="payroll-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee or payroll ID..."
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

        <div className="payroll-table-wrapper">
          <table className="payroll-table">
            <thead>
              <tr>
                <th>Payroll ID</th>
                <th>Employee</th>
                <th>Department</th>
                <th>Period</th>
                <th>Net Salary</th>
                <th>Payment Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayrolls.map((payroll) => (
                <tr key={payroll.id}>
                  <td>{payroll.id}</td>
                  <td>
                    <strong>{payroll.employeeName}</strong>
                    <small>{payroll.employeeId}</small>
                  </td>
                  <td>{payroll.department}</td>
                  <td>
                    {payroll.month} {payroll.year}
                  </td>
                  <td>{formatCurrency(payroll.netSalary)}</td>
                  <td>{payroll.paymentDate}</td>
                  <td>
                    <span
                      className={`payroll-status ${
                        payroll.status === "Paid" ? "paid" : "pending"
                      }`}
                    >
                      {payroll.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="payroll-view-btn"
                      onClick={() =>
                        navigate(`/manager/my-payrolls/${payroll.id}`)
                      }
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayrolls.length === 0 && (
                <tr>
                  <td colSpan="8" className="payroll-empty">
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