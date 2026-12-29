import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  DollarSign,
  CheckCircle,
  Clock,
  Search,
  Eye,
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
    const fetchMyPayrolls = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/payrolls/my");

        setPayrolls(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (err) {
        console.error("Failed to fetch payrolls:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load your payroll records."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyPayrolls();
  }, []);

  const stats = useMemo(() => {
    return {
      total: payrolls.length,
      paid: payrolls.filter(
        (payroll) => payroll.status === "PAID"
      ).length,
      pending: payrolls.filter(
        (payroll) => payroll.status === "PENDING"
      ).length,
    };
  }, [payrolls]);

  const statuses = useMemo(() => {
    return [...new Set(payrolls.map((payroll) => payroll.status).filter(Boolean))];
  }, [payrolls]);

  const filteredPayrolls = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return payrolls.filter((payroll) => {
      const matchesSearch =
        String(payroll.id ?? "").toLowerCase().includes(search) ||
        (payroll.employeeName ?? "").toLowerCase().includes(search) ||
        (payroll.employeeNumber ?? "").toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || payroll.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payrolls, searchTerm, statusFilter]);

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

  return (
    <div className="my-payrolls-page">
      <div className="my-payrolls-header">
        <div>
          <h1>My Payroll</h1>
          <p>View your payroll records and payment information.</p>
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
              placeholder="Search payroll ID or employee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="payroll-empty">Loading payroll records...</div>
        ) : error ? (
          <div className="payroll-empty">{error}</div>
        ) : (
          <div className="payroll-table-wrapper">
            <table className="payroll-table">
              <thead>
                <tr>
                  <th>Payroll ID</th>
                  <th>Period</th>
                  <th>Gross Salary</th>
                  <th>Bonus</th>
                  <th>Overtime Pay</th>
                  <th>Additional Payment</th>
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
                      {payroll.payrollMonth}/{payroll.payrollYear}
                    </td>
                    <td>{formatCurrency(payroll.grossSalary)}</td>
                    <td>{formatCurrency(payroll.bonus)}</td>
                    <td>{formatCurrency(payroll.overtimePay)}</td>
                    <td>{formatCurrency(payroll.additionalPayment)}</td>
                    <td>{formatDate(payroll.paymentDate)}</td>
                    <td>
                      <span
                        className={`payroll-status ${getStatusClass(
                          payroll.status
                        )}`}
                      >
                        {formatStatus(payroll.status)}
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
                    <td colSpan="9" className="payroll-empty">
                      No payroll records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPayrolls;
