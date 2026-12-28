import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Wallet,
  CircleDollarSign,
  Clock,
  CheckCircle,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Payrolls.css";

const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

const currency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const getTotalPayment = (item) =>
  Number(item.grossSalary || 0) +
  Number(item.bonus || 0) +
  Number(item.overtimePay || 0) +
  Number(item.additionalPayment || 0);

function Payrolls() {
  const navigate = useNavigate();
  const { roles = [] } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [monthFilter, setMonthFilter] = useState("ALL");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    const fetchPayrolls = async () => {
      try {
        const response = await api.get("/payrolls");
        setPayrolls(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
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

  const stats = useMemo(() => {
    const paid = payrolls.filter((item) => item.status === "PAID");
    const pending = payrolls.filter((item) => item.status === "PENDING");

    return {
      total: payrolls.length,
      paid: paid.length,
      pending: pending.length,
      totalPayment: payrolls.reduce(
        (sum, item) => sum + getTotalPayment(item),
        0
      ),
    };
  }, [payrolls]);

  const years = useMemo(() => {
    return [...new Set(payrolls.map((item) => item.payrollYear))]
      .filter(Boolean)
      .sort((a, b) => b - a);
  }, [payrolls]);

  const filteredPayrolls = useMemo(() => {
    return payrolls.filter((item) => {
      const searchText = search.toLowerCase();

      const searchMatch =
        item.employeeName?.toLowerCase().includes(searchText) ||
        item.employeeNumber?.toLowerCase().includes(searchText);

      return (
        searchMatch &&
        (statusFilter === "ALL" || item.status === statusFilter) &&
        (monthFilter === "ALL" ||
          item.payrollMonth === Number(monthFilter)) &&
        (yearFilter === "ALL" ||
          item.payrollYear === Number(yearFilter))
      );
    });
  }, [payrolls, search, statusFilter, monthFilter, yearFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPayrolls.length / itemsPerPage)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedPayrolls = filteredPayrolls.slice(
    (safeCurrentPage - 1) * itemsPerPage,
    safeCurrentPage * itemsPerPage
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payroll?")) {
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      await api.delete(`/payrolls/${id}`);

      setPayrolls((previous) =>
        previous.filter((item) => String(item.id) !== String(id))
      );

      setCurrentPage(1);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Payroll could not be deleted."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="payroll-page">
        <h2>Loading payroll records...</h2>
      </div>
    );
  }

  return (
    <div className="payroll-page">
      <div className="payroll-page-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage employee salaries and payroll records.</p>
        </div>

        {canManage && (
          <button
            type="button"
            className="payroll-primary-btn"
            onClick={() => navigate("/admin/payrolls/create")}
          >
            <Plus size={18} />
            Create Payroll
          </button>
        )}
      </div>

      {error && <p className="payroll-form-error">{error}</p>}

      <div className="payroll-stats">
        <div className="payroll-stat-card">
          <div className="payroll-stat-icon total">
            <Wallet size={21} />
          </div>
          <div>
            <span>Total Records</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="payroll-stat-card">
          <div className="payroll-stat-icon amount">
            <CircleDollarSign size={21} />
          </div>
          <div>
            <span>Total Payroll Amount</span>
            <h2>{currency(stats.totalPayment)}</h2>
          </div>
        </div>

        <div className="payroll-stat-card">
          <div className="payroll-stat-icon paid">
            <CheckCircle size={21} />
          </div>
          <div>
            <span>Paid Records</span>
            <h2>{stats.paid}</h2>
          </div>
        </div>

        <div className="payroll-stat-card">
          <div className="payroll-stat-icon pending">
            <Clock size={21} />
          </div>
          <div>
            <span>Pending Records</span>
            <h2>{stats.pending}</h2>
          </div>
        </div>
      </div>

      <div className="payroll-content">
        <div className="payroll-toolbar">
          <div className="payroll-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee or employee number..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="payroll-filters">
            <select
              value={monthFilter}
              onChange={(event) =>
                handleFilterChange(setMonthFilter, event.target.value)
              }
            >
              <option value="ALL">All Months</option>
              {monthNames.map((month, index) => (
                <option key={month} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>

            <select
              value={yearFilter}
              onChange={(event) =>
                handleFilterChange(setYearFilter, event.target.value)
              }
            >
              <option value="ALL">All Years</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) =>
                handleFilterChange(setStatusFilter, event.target.value)
              }
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="PAID">Paid</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="payroll-table-wrapper">
          <table className="payroll-table">
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>PERIOD</th>
                <th>GROSS SALARY</th>
                <th>BONUS</th>
                <th>OVERTIME</th>
                <th>ADDITIONAL</th>
                <th>TOTAL PAYMENT</th>
                <th>STATUS</th>
                {canManage && <th>ACTIONS</th>}
              </tr>
            </thead>

            <tbody>
              {paginatedPayrolls.map((payroll) => (
                <tr key={payroll.id}>
                  <td>
                    <div className="payroll-employee">
                      <div className="payroll-avatar">
                        {payroll.employeeName?.charAt(0)?.toUpperCase() || "E"}
                      </div>
                      <div>
                        <strong>
                          {payroll.employeeName || "Unknown Employee"}
                        </strong>
                        <span>{payroll.employeeNumber || "-"}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="payroll-period">
                      <CalendarDays size={15} />
                      {monthNames[Number(payroll.payrollMonth) - 1] || "-"}{" "}
                      {payroll.payrollYear}
                    </div>
                  </td>

                  <td>{currency(payroll.grossSalary)}</td>

                  <td className="payroll-positive">
                    {currency(payroll.bonus)}
                  </td>

                  <td className="payroll-positive">
                    {currency(payroll.overtimePay)}
                  </td>

                  <td className="payroll-positive">
                    {currency(payroll.additionalPayment)}
                  </td>

                  <td>
                    <strong className="payroll-net">
                      {currency(getTotalPayment(payroll))}
                    </strong>
                  </td>

                  <td>
                    <span
                      className={`payroll-status ${
                        (payroll.status || "PENDING").toLowerCase()
                      }`}
                    >
                      {payroll.status || "PENDING"}
                    </span>
                  </td>

                  {canManage && (
                    <td>
                      <div className="payroll-actions">
                        <button
                          type="button"
                          className="payroll-action-btn"
                          title="View Details"
                          onClick={() =>
                            navigate(`/admin/payrolls/${payroll.id}`)
                          }
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          className="payroll-action-btn edit"
                          title="Edit Payroll"
                          onClick={() =>
                            navigate(`/admin/payrolls/${payroll.id}/edit`)
                          }
                        >
                          <Pencil size={16} />
                        </button>

                        {isAdmin && (
                          <button
                            type="button"
                            className="payroll-action-btn delete"
                            title="Delete Payroll"
                            disabled={deletingId === payroll.id}
                            onClick={() => handleDelete(payroll.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}

              {paginatedPayrolls.length === 0 && (
                <tr>
                  <td
                    colSpan={canManage ? 9 : 8}
                    className="payroll-empty"
                  >
                    No payroll records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="payroll-pagination">
          <span>
            Showing{" "}
            {filteredPayrolls.length === 0
              ? 0
              : (safeCurrentPage - 1) * itemsPerPage + 1}
            {" - "}
            {Math.min(
              safeCurrentPage * itemsPerPage,
              filteredPayrolls.length
            )}
            {" of "}
            {filteredPayrolls.length} records
          </span>

          <div className="payroll-pagination-controls">
            <button
              type="button"
              disabled={safeCurrentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              {safeCurrentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={safeCurrentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payrolls;
