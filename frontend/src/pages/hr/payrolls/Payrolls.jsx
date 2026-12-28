
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  Wallet,
  Clock,
  CheckCircle,
  CircleDollarSign,
} from "lucide-react";
import {
  getPayrolls,
  savePayrolls,
  formatCurrency,
} from "./payrollData";
import "./Payrolls.css";

function Payrolls() {
  const navigate = useNavigate();
  const [payrolls, setPayrolls] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadPayrolls = () => setPayrolls(getPayrolls());

  useEffect(() => {
    loadPayrolls();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this payroll record?")) {
      return;
    }

    const updated = payrolls.filter((payroll) => payroll.id !== id);
    savePayrolls(updated);
    setPayrolls(updated);
  };

  const filteredPayrolls = payrolls.filter((payroll) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      payroll.employeeName.toLowerCase().includes(search) ||
      payroll.employeeId.toLowerCase().includes(search) ||
      payroll.department.toLowerCase().includes(search) ||
      payroll.payPeriod.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || payroll.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPayroll = payrolls.reduce(
    (total, payroll) => total + Number(payroll.netSalary || 0),
    0
  );

  const paidPayroll = payrolls
    .filter((payroll) => payroll.status === "Paid")
    .reduce((total, payroll) => total + Number(payroll.netSalary || 0), 0);

  const pendingCount = payrolls.filter(
    (payroll) => payroll.status === "Pending"
  ).length;

  return (
    <div className="hr-payrolls-page">
      <div className="hr-payrolls-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage employee salaries and payment records.</p>
        </div>

        <button
          className="hr-payrolls-add-btn"
          onClick={() => navigate("/hr/payrolls/create")}
        >
          <Plus size={18} />
          Create Payroll
        </button>
      </div>

      <div className="hr-payrolls-stats">
        <div className="hr-payrolls-stat-card">
          <div className="hr-payrolls-stat-icon blue">
            <Wallet size={22} />
          </div>
          <div>
            <span>Total Payroll</span>
            <strong>{formatCurrency(totalPayroll)}</strong>
          </div>
        </div>

        <div className="hr-payrolls-stat-card">
          <div className="hr-payrolls-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Paid Amount</span>
            <strong>{formatCurrency(paidPayroll)}</strong>
          </div>
        </div>

        <div className="hr-payrolls-stat-card">
          <div className="hr-payrolls-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending Payments</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>

        <div className="hr-payrolls-stat-card">
          <div className="hr-payrolls-stat-icon purple">
            <CircleDollarSign size={22} />
          </div>
          <div>
            <span>Payroll Records</span>
            <strong>{payrolls.length}</strong>
          </div>
        </div>
      </div>

      <div className="hr-payrolls-card">
        <div className="hr-payrolls-toolbar">
          <div className="hr-payrolls-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee, ID, department..."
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
            <option value="Processing">Processing</option>
          </select>
        </div>

        <div className="hr-payrolls-table-wrapper">
          <table className="hr-payrolls-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Pay Period</th>
                <th>Base Salary</th>
                <th>Net Salary</th>
                <th>Payment Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayrolls.length > 0 ? (
                filteredPayrolls.map((payroll) => (
                  <tr key={payroll.id}>
                    <td>
                      <div className="hr-payrolls-employee">
                        <strong>{payroll.employeeName}</strong>
                        <span>{payroll.employeeId}</span>
                      </div>
                    </td>
                    <td>{payroll.department}</td>
                    <td>{payroll.payPeriod}</td>
                    <td>{formatCurrency(payroll.baseSalary)}</td>
                    <td className="hr-payrolls-net">
                      {formatCurrency(payroll.netSalary)}
                    </td>
                    <td>{payroll.paymentDate}</td>
                    <td>
                      <span
                        className={`hr-payrolls-status ${payroll.status.toLowerCase()}`}
                      >
                        {payroll.status}
                      </span>
                    </td>
                    <td>
                      <div className="hr-payrolls-actions">
                        <button
                          title="View"
                          onClick={() => navigate(`/hr/payrolls/${payroll.id}`)}
                        >
                          <Eye size={17} />
                        </button>
                        <button
                          title="Edit"
                          onClick={() =>
                            navigate(`/hr/payrolls/${payroll.id}/edit`)
                          }
                        >
                          <Edit size={17} />
                        </button>
                        <button
                          title="Delete"
                          className="delete"
                          onClick={() => handleDelete(payroll.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="hr-payrolls-empty">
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

export default Payrolls;
