
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import "../styles/Dashboard.css";

const employeeData = [
  { department: "Engineering", employees: 65 },
  { department: "HR", employees: 28 },
  { department: "Marketing", employees: 42 },
  { department: "Finance", employees: 35 },
  { department: "Sales", employees: 58 },
  { department: "Operations", employees: 20 },
];

const hiringData = [
  { month: "Jan", employees: 12 },
  { month: "Feb", employees: 18 },
  { month: "Mar", employees: 15 },
  { month: "Apr", employees: 24 },
  { month: "May", employees: 20 },
  { month: "Jun", employees: 30 },
];

const leaveData = [
  { name: "Annual Leave", value: 45 },
  { name: "Sick Leave", value: 25 },
  { name: "Personal Leave", value: 20 },
  { name: "Other", value: 10 },
];

const leaveColors = ["#2563EB", "#10B981", "#F59E0B", "#94A3B8"];

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">P</div>
          <span>PeopleFlow</span>
        </div>

        <div className="sidebar-menu">
          <p className="menu-title">MAIN MENU</p>
          <a href="#" className="menu-item active"><span>▦</span> Dashboard</a>
          <a href="#" className="menu-item"><span>♙</span> Employees</a>
          <a href="#" className="menu-item"><span>▤</span> Departments</a>
          <a href="#" className="menu-item"><span>▧</span> Leave Requests</a>
          <a href="#" className="menu-item"><span>＄</span> Payroll</a>
          <a href="#" className="menu-item"><span>★</span> Performance</a>

          <p className="menu-title management-title">MANAGEMENT</p>
          <a href="#" className="menu-item"><span>♧</span> User Management</a>
          <a href="#" className="menu-item"><span>▥</span> Reports</a>
          <a href="#" className="menu-item"><span>⚙</span> Settings</a>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">A</div>
            <div>
              <h4>Admin User</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="topbar-actions">
            <button className="notification-button">♧</button>
            <div className="topbar-profile">
              <div className="user-avatar">A</div>
              <span>Admin User</span>
            </div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="welcome-banner">
            <div>
              <h2>Good Morning, Admin!</h2>
              <p>
                Here's an overview of your organization's
                workforce and activities.
              </p>
            </div>
            <div className="welcome-icon">✦</div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon employees-icon">♙</div>
              <p>Total Employees</p>
              <h2>248</h2>
              <span className="stat-description">Active workforce</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon departments-icon">▤</div>
              <p>Departments</p>
              <h2>12</h2>
              <span className="stat-description">Organization units</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon leave-icon">▧</div>
              <p>Pending Leaves</p>
              <h2>18</h2>
              <span className="stat-description">Awaiting approval</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon performance-icon">★</div>
              <p>Evaluations</p>
              <h2>86</h2>
              <span className="stat-description">Completed evaluations</span>
            </div>
          </div>

          {/* CHARTS */}
<p style={{ color: "red", fontSize: "20px" }}>
  GRAFİK TESTİ
</p>

          <div className="charts-grid">
            <div className="dashboard-panel chart-panel">
              <div className="panel-header">
                <h3>Employees by Department</h3>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={employeeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="employees"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="dashboard-panel chart-panel">
              <div className="panel-header">
                <h3>Monthly Hiring</h3>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={hiringData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="employees"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="dashboard-bottom-grid">
            <div className="dashboard-panel chart-panel leave-chart-panel">
              <div className="panel-header">
                <h3>Leave Overview</h3>
              </div>

              <div className="chart-container pie-chart-container">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={leaveData}
                      cx="50%"
                      cy="45%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {leaveData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={leaveColors[index]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="dashboard-panel">
              <div className="panel-header">
                <h3>Recent Leave Requests</h3>
                <a href="#">View All</a>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Leave Type</th>
                      <th>Duration</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>John Smith</td>
                      <td>Annual Leave</td>
                      <td>5 Days</td>
                      <td><span className="status pending">Pending</span></td>
                    </tr>
                    <tr>
                      <td>Emily Johnson</td>
                      <td>Sick Leave</td>
                      <td>2 Days</td>
                      <td><span className="status approved">Approved</span></td>
                    </tr>
                    <tr>
                      <td>Michael Brown</td>
                      <td>Annual Leave</td>
                      <td>3 Days</td>
                      <td><span className="status pending">Pending</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="dashboard-panel activity-panel">
            <div className="panel-header">
              <h3>Quick Overview</h3>
            </div>

            <div className="overview-item">
              <div className="overview-dot blue-dot"></div>
              <div>
                <h4>New Employees</h4>
                <p>8 employees this month</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-dot green-dot"></div>
              <div>
                <h4>Approved Leaves</h4>
                <p>24 requests approved</p>
              </div>
            </div>

            <div className="overview-item">
              <div className="overview-dot orange-dot"></div>
              <div>
                <h4>Pending Evaluations</h4>
                <p>12 evaluations remaining</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
