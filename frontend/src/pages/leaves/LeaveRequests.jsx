
import "./LeaveRequests.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Download,
  ClipboardCheck,
} from "lucide-react";

const leaveRequests = [
  {
    id: "LR-1001",
    employee: "Sarah Williams",
    initials: "SW",
    department: "Human Resources",
    type: "Annual Leave",
    start: "Dec 22, 2026",
    end: "Dec 26, 2026",
    days: 5,
    status: "Pending",
  },
  {
    id: "LR-1002",
    employee: "Michael Brown",
    initials: "MB",
    department: "Engineering",
    type: "Sick Leave",
    start: "Dec 15, 2026",
    end: "Dec 17, 2026",
    days: 3,
    status: "Approved",
  },
  {
    id: "LR-1003",
    employee: "Emily Davis",
    initials: "ED",
    department: "Marketing",
    type: "Personal Leave",
    start: "Dec 20, 2026",
    end: "Dec 20, 2026",
    days: 1,
    status: "Rejected",
  },
  {
    id: "LR-1004",
    employee: "James Wilson",
    initials: "JW",
    department: "Finance",
    type: "Annual Leave",
    start: "Dec 28, 2026",
    end: "Dec 31, 2026",
    days: 4,
    status: "Pending",
  },
  {
    id: "LR-1005",
    employee: "Olivia Taylor",
    initials: "OT",
    department: "Engineering",
    type: "Annual Leave",
    start: "Jan 05, 2027",
    end: "Jan 09, 2027",
    days: 5,
    status: "Approved",
  },
];

function LeaveRequests() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Leave Management"
          subtitle="Manage and review employee leave requests"
        />

        <section className="leave-requests-content">
          <div className="leave-page-heading">
            <div>
              <h1>Leave Requests</h1>
              <p>View and manage all employee leave applications.</p>
            </div>

            <div className="leave-page-actions">
              <Link to="/leave-approval" className="leave-approval-button">
                <ClipboardCheck size={16} />
                Leave Approval
              </Link>

              <Link to="/leaves/new" className="leave-create-button">
                + New Leave Request
              </Link>
            </div>
          </div>

          {/* STAT CARDS */}
          <div className="leave-stats-grid">
            <div className="leave-stat-card">
              <div className="leave-stat-icon blue">
                <ClipboardList size={21} />
              </div>
              <div>
                <span>Total Requests</span>
                <h3>128</h3>
              </div>
            </div>

            <div className="leave-stat-card">
              <div className="leave-stat-icon orange">
                <Clock size={21} />
              </div>
              <div>
                <span>Pending Requests</span>
                <h3>18</h3>
              </div>
            </div>

            <div className="leave-stat-card">
              <div className="leave-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Approved Requests</span>
                <h3>96</h3>
              </div>
            </div>

            <div className="leave-stat-card">
              <div className="leave-stat-icon red">
                <XCircle size={21} />
              </div>
              <div>
                <span>Rejected Requests</span>
                <h3>14</h3>
              </div>
            </div>
          </div>

          <section className="leave-table-panel">
            <div className="leave-table-heading">
              <div>
                <h2>All Leave Requests</h2>
                <p>Recent employee leave applications</p>
              </div>

              <button className="leave-export-button">
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="leave-filters">
              <input
                type="text"
                placeholder="Search employee or request ID..."
              />

              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option value="engineering">Engineering</option>
                <option value="hr">Human Resources</option>
                <option value="marketing">Marketing</option>
                <option value="finance">Finance</option>
              </select>

              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="leave-table-wrapper">
              <table className="leave-table">
                <thead>
                  <tr>
                    <th>REQUEST ID</th>
                    <th>EMPLOYEE</th>
                    <th>LEAVE TYPE</th>
                    <th>START DATE</th>
                    <th>END DATE</th>
                    <th>DAYS</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {leaveRequests.map((request) => (
                    <tr key={request.id}>
                      <td className="leave-request-id">{request.id}</td>

                      <td>
                        <div className="leave-employee">
                          <div className="leave-avatar">
                            {request.initials}
                          </div>
                          <div>
                            <strong>{request.employee}</strong>
                            <span>{request.department}</span>
                          </div>
                        </div>
                      </td>

                      <td>{request.type}</td>
                      <td>{request.start}</td>
                      <td>{request.end}</td>
                      <td>{request.days}</td>

                      <td>
                        <span
                          className={`leave-status ${request.status.toLowerCase()}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td>
                        <Link
                          to={`/leaves/${request.id}`}
                          className="leave-view-button"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="leave-pagination">
              <span>Showing 1–5 of 128 requests</span>

              <div>
                <button disabled>Previous</button>
                <button className="current-page">1</button>
                <button>2</button>
                <button>3</button>
                <button>Next</button>
              </div>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default LeaveRequests;
