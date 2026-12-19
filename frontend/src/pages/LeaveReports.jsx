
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

import "../styles/LeaveReports.css";

const leaveTypeData = [
  { type: "Annual", requests: 65 },
  { type: "Sick", requests: 32 },
  { type: "Personal", requests: 18 },
  { type: "Maternity", requests: 9 },
  { type: "Other", requests: 12 },
];

const leaveStatusData = [
  { name: "Approved", value: 85 },
  { name: "Pending", value: 25 },
  { name: "Rejected", value: 26 },
];

const monthlyData = [
  { month: "Jan", requests: 18 },
  { month: "Feb", requests: 24 },
  { month: "Mar", requests: 20 },
  { month: "Apr", requests: 32 },
  { month: "May", requests: 28 },
  { month: "Jun", requests: 39 },
];

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

const requests = [
  { id: "LV-001", employee: "Sarah Williams", department: "Human Resources", type: "Annual Leave", duration: "5 Days", start: "Jan 12, 2026", status: "Approved" },
  { id: "LV-002", employee: "John Anderson", department: "Engineering", type: "Sick Leave", duration: "2 Days", start: "Jan 18, 2026", status: "Pending" },
  { id: "LV-003", employee: "Emily Davis", department: "Marketing", type: "Personal Leave", duration: "1 Day", start: "Jan 20, 2026", status: "Approved" },
  { id: "LV-004", employee: "Michael Brown", department: "Finance", type: "Annual Leave", duration: "7 Days", start: "Feb 02, 2026", status: "Rejected" },
  { id: "LV-005", employee: "Daniel Wilson", department: "Sales", type: "Sick Leave", duration: "3 Days", start: "Feb 10, 2026", status: "Approved" },
];

function LeaveReports() {
  return (
    <div className="leave-reports-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <h2>PeopleFlow</h2>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">MAIN MENU</p>
          <a href="#" className="menu-item">Dashboard</a>
          <a href="#" className="menu-item">Employees</a>
          <a href="#" className="menu-item">Departments</a>
          <a href="#" className="menu-item active">Leave Requests</a>
          <a href="#" className="menu-item">Payroll</a>
          <a href="#" className="menu-item">Performance</a>
          <a href="#" className="menu-item">Users</a>

          <p className="menu-label">MANAGEMENT</p>
          <a href="#" className="menu-item active">Reports</a>
          <a href="#" className="menu-item">Settings</a>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="leave-reports-main">
        <header className="topbar">
          <div>
            <h2>Leave Reports</h2>
            <p>Leave statistics and absence analytics</p>
          </div>
          <div className="topbar-profile">
            <span>Admin User</span>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <div className="leave-reports-content">
          <div className="leave-report-heading">
            <div>
              <h1>Leave Reports</h1>
              <p>Monitor leave requests, employee absences and leave trends.</p>
            </div>
            <div className="leave-report-actions">
              <select defaultValue="2026">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
              <button>Export Report</button>
            </div>
          </div>

          <section className="leave-report-stats">
            <div className="leave-report-stat">
              <span>Total Requests</span>
              <h2>136</h2>
              <small>Current year</small>
            </div>
            <div className="leave-report-stat">
              <span>Approved Requests</span>
              <h2>85</h2>
              <small className="leave-green">62.5% approval rate</small>
            </div>
            <div className="leave-report-stat">
              <span>Pending Requests</span>
              <h2>25</h2>
              <small className="leave-orange">Awaiting review</small>
            </div>
            <div className="leave-report-stat">
              <span>Average Leave Duration</span>
              <h2>4.2 Days</h2>
              <small>Per approved request</small>
            </div>
          </section>

          <section className="leave-report-charts">
            <div className="leave-report-panel">
              <div className="leave-panel-heading">
                <h3>Leave Requests by Type</h3>
                <p>Distribution of employee leave categories</p>
              </div>
              <div className="leave-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={leaveTypeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="type" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="requests" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="leave-report-panel">
              <div className="leave-panel-heading">
                <h3>Request Status Overview</h3>
                <p>Approval status distribution</p>
              </div>
              <div className="leave-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={leaveStatusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {leaveStatusData.map((entry, index) => (
                        <Cell key={entry.name} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="leave-report-panel leave-monthly-panel">
              <div className="leave-panel-heading">
                <h3>Monthly Leave Request Trend</h3>
                <p>Number of submitted requests per month</p>
              </div>
              <div className="leave-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="requests"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="leave-report-panel leave-table-panel">
            <div className="leave-panel-heading">
              <div>
                <h3>Recent Leave Requests</h3>
                <p>Overview of recent employee leave applications</p>
              </div>
              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="leave-report-table-wrapper">
              <table className="leave-report-table">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Leave Type</th>
                    <th>Duration</th>
                    <th>Start Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.id}</td>
                      <td className="leave-employee-name">{request.employee}</td>
                      <td>{request.department}</td>
                      <td>{request.type}</td>
                      <td>{request.duration}</td>
                      <td>{request.start}</td>
                      <td>
                        <span className={`leave-status ${request.status.toLowerCase()}`}>
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default LeaveReports;
