
import "./MyLeaveRequests.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  Plus,
  ClipboardList,
  CheckCircle2,
  Clock3,
  CalendarDays,
} from "lucide-react";

function MyLeaveRequests() {
  const leaveRequests = [
    { id: "LEV-2026-006", type: "Annual Leave", start: "Dec 21, 2026", end: "Dec 25, 2026", days: 5, date: "Dec 10, 2026", status: "Approved" },
    { id: "LEV-2026-005", type: "Sick Leave", start: "Dec 14, 2026", end: "Dec 15, 2026", days: 2, date: "Dec 12, 2026", status: "Pending" },
    { id: "LEV-2026-004", type: "Personal Leave", start: "Nov 18, 2026", end: "Nov 18, 2026", days: 1, date: "Nov 15, 2026", status: "Rejected" },
    { id: "LEV-2026-003", type: "Annual Leave", start: "Oct 05, 2026", end: "Oct 09, 2026", days: 5, date: "Sep 20, 2026", status: "Approved" },
    { id: "LEV-2026-002", type: "Sick Leave", start: "Aug 12, 2026", end: "Aug 12, 2026", days: 1, date: "Aug 11, 2026", status: "Approved" },
    { id: "LEV-2026-001", type: "Annual Leave", start: "Jul 06, 2026", end: "Jul 10, 2026", days: 5, date: "Jun 20, 2026", status: "Approved" },
  ];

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
                View your leave history and monitor the status of your applications.
              </p>
            </div>

            <Link to="/leaves/new" className="my-leave-create-btn">
              <Plus size={17} />
              New Leave Request
            </Link>
          </div>

          <div className="my-leave-profile-card">
            <div className="my-leave-profile-avatar">JA</div>

            <div className="my-leave-employee-info">
              <h2>John Anderson</h2>
              <p>Senior Developer · Engineering Department</p>
              <span>Employee ID: EMP-2024-001</span>
            </div>

            <div className="my-leave-period">
              <span>Current Leave Balance</span>
              <strong>14 Days</strong>
            </div>
          </div>

          <div className="my-leave-stats">
            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon blue">
                <ClipboardList size={21} />
              </div>
              <div>
                <span>Total Requests</span>
                <h2>6</h2>
                <small>All applications</small>
              </div>
            </div>

            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Approved</span>
                <h2>4</h2>
                <small>Successfully approved</small>
              </div>
            </div>

            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <span>Pending</span>
                <h2>1</h2>
                <small>Waiting for approval</small>
              </div>
            </div>

            <div className="my-leave-stat-card">
              <div className="my-leave-stat-icon purple">
                <CalendarDays size={21} />
              </div>
              <div>
                <span>Days Used</span>
                <h2>12</h2>
                <small>Year to date</small>
              </div>
            </div>
          </div>

          <div className="my-leave-table-panel">
            <div className="my-leave-table-header">
              <div>
                <h2>Leave History</h2>
                <p>Your recent leave applications</p>
              </div>

              <select defaultValue="2026">
                <option value="2026">Year: 2026</option>
                <option value="2025">Year: 2025</option>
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
                  {leaveRequests.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <strong className="my-leave-type">
                          {request.type}
                        </strong>
                        <span className="my-leave-id">{request.id}</span>
                      </td>

                      <td>{request.start}</td>
                      <td>{request.end}</td>
                      <td>{request.days}</td>
                      <td>{request.date}</td>

                      <td>
                        <span
                          className={`my-leave-status ${request.status.toLowerCase()}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td>
                        <Link
                          to={`/leaves/${request.id}`}
                          className="my-leave-view-btn"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="my-leave-pagination">
              <span>Showing 1–6 of 6 leave requests</span>

              <div>
                <button disabled>Previous</button>
                <button className="selected">1</button>
                <button disabled>Next</button>
              </div>
            </div>
          </div>

          
        </section>
      </main>
    </div>
  );
}

export default MyLeaveRequests;
