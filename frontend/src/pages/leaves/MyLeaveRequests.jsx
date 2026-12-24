import { useEffect, useMemo, useState } from "react";
import "./MyLeaveRequests.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";
import {
  Plus,
  ClipboardList,
  CheckCircle2,
  Clock3,
  CalendarDays,
} from "lucide-react";

const leaveTypeLabels = {
  ANNUAL: "Annual Leave",
  SICK: "Sick Leave",
  MATERNITY: "Maternity Leave",
  PATERNITY: "Paternity Leave",
  UNPAID: "Unpaid Leave",
  MARRIAGE: "Marriage Leave",
  BEREAVEMENT: "Bereavement Leave",
  OTHER: "Other",
};

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function calculateDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  return Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

function MyLeaveRequests() {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const requestsPerPage = 10;

  useEffect(() => {
    const fetchMyLeaveRequests = async () => {
      try {
        setLoading(true);

        const [leaveResponse, employeeResponse] = await Promise.all([
          api.get("/leave-requests/my"),
          api.get("/employees/me"),
        ]);

        setLeaveRequests(leaveResponse.data);
        setEmployee(employeeResponse.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "An error occurred while loading your leave requests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyLeaveRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    if (selectedYear === "ALL") return leaveRequests;

    return leaveRequests.filter(
      (request) => request.startDate?.slice(0, 4) === selectedYear
    );
  }, [leaveRequests, selectedYear]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedYear]);

  const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);
  const startIndex = (currentPage - 1) * requestsPerPage;

  const paginatedRequests = filteredRequests.slice(
    startIndex,
    startIndex + requestsPerPage
  );

  const startItem =
    filteredRequests.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + requestsPerPage,
    filteredRequests.length
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const totalRequests = filteredRequests.length;

  const approvedRequests = filteredRequests.filter(
    (request) => request.status === "APPROVED"
  );

  const pendingRequests = filteredRequests.filter(
    (request) => request.status === "PENDING"
  );

  const daysUsed = approvedRequests.reduce(
    (total, request) =>
      total + calculateDays(request.startDate, request.endDate),
    0
  );

  const years = [
    ...new Set(
      leaveRequests
        .map((request) => request.startDate?.slice(0, 4))
        .filter(Boolean)
    ),
  ].sort((a, b) => b.localeCompare(a));

  const employeeName = employee
    ? `${employee.firstName || ""} ${employee.lastName || ""}`.trim()
    : "Employee";

  const initials = employeeName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="my-leave-main">
        <Topbar
          title="My Leave Requests"
          subtitle="Manage and track your leave applications"
        />

        <section className="my-leave-content">
          <div className="my-leave-heading">
            <div>
              <h1>My Leave Requests</h1>
              <p>
                View your leave history and monitor the status of your
                applications.
              </p>
            </div>

            <Link to="/leaves/new" className="my-leave-create-btn">
              <Plus size={17} />
              New Leave Request
            </Link>
          </div>

          <div className="my-leave-profile-card">
            <div className="my-leave-profile-avatar">
              {initials || "EM"}
            </div>

            <div className="my-leave-employee-info">
              <h2>{employeeName}</h2>
              <p>
                {employee?.position || "Employee"}
                {employee?.departmentName
                  ? ` · ${employee.departmentName}`
                  : ""}
              </p>
              <span>
                Employee ID: {employee?.employeeNumber || "—"}
              </span>
            </div>

            <div className="my-leave-period">
              <span>Current Leave Balance</span>
              <strong>—</strong>
              <small>Not provided by backend</small>
            </div>
          </div>

          <div className="my-leave-stats">
            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon blue">
                <ClipboardList size={21} />
              </div>
              <div>
                <span>Total Requests</span>
                <h2>{totalRequests}</h2>
                <small>All applications</small>
              </div>
            </div>

            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Approved</span>
                <h2>{approvedRequests.length}</h2>
                <small>Successfully approved</small>
              </div>
            </div>

            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <span>Pending</span>
                <h2>{pendingRequests.length}</h2>
                <small>Waiting for approval</small>
              </div>
            </div>

            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon purple">
                <CalendarDays size={21} />
              </div>
              <div>
                <span>Days Used</span>
                <h2>{daysUsed}</h2>
                <small>Approved days in selected year</small>
              </div>
            </div>
          </div>

          <div className="my-leave-table-panel">
            <div className="my-leave-table-header">
              <div>
                <h2>Leave History</h2>
                <p>Your recent leave applications</p>
              </div>

              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                <option value="ALL">All Years</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    Year: {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="my-leave-table-wrapper">
              <table className="my-leave-table">
                <thead>
                  <tr>
                    <th>Leave Type</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Days</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7">Loading your leave requests...</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="7">{error}</td>
                    </tr>
                  ) : filteredRequests.length === 0 ? (
                    <tr>
                      <td colSpan="7">
                        No leave requests found for this year.
                      </td>
                    </tr>
                  ) : (
                    paginatedRequests.map((request) => (
                      <tr key={request.id}>
                        <td>
                          <strong className="my-leave-type">
                            {leaveTypeLabels[request.leaveType] ||
                              request.leaveType}
                          </strong>
                          <span className="my-leave-id">
                            LEV-{String(request.id).padStart(4, "0")}
                          </span>
                        </td>

                        <td>{formatDate(request.startDate)}</td>
                        <td>{formatDate(request.endDate)}</td>
                        <td>
                          {calculateDays(
                            request.startDate,
                            request.endDate
                          )}
                        </td>
                        <td>
                          {formatDate(request.createdAt?.slice(0, 10))}
                        </td>

                        <td>
                          <span
                            className={`my-leave-status ${(
                              request.status || ""
                            ).toLowerCase()}`}
                          >
                            {request.status || "Unknown"}
                          </span>
                        </td>

                        <td>
                          <Link
                            to={`/my-leaves/${request.id}`}
                            className="my-leave-view-btn"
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

            <div className="my-leave-pagination">
              <span>
                Showing {startItem}-{endItem} of {filteredRequests.length}{" "}
                leave requests
              </span>

              {!loading && !error && (
                <div className="pagination-controls">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1 || totalPages === 0}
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
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MyLeaveRequests;
