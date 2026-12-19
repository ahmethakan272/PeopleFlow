
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "../styles/Reports.css";

const departmentData = [
  { department: "Engineering", employees: 65 },
  { department: "HR", employees: 28 },
  { department: "Marketing", employees: 42 },
  { department: "Finance", employees: 35 },
  { department: "Sales", employees: 58 },
  { department: "Operations", employees: 20 },
];

const payrollData = [
  { month: "Jan", amount: 145 },
  { month: "Feb", amount: 152 },
  { month: "Mar", amount: 148 },
  { month: "Apr", amount: 165 },
  { month: "May", amount: 172 },
  { month: "Jun", amount: 184 },
];

const leaveData = [
  { name: "Approved", value: 65 },
  { name: "Pending", value: 25 },
  { name: "Rejected", value: 10 },
];

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

function Reports() {
  return (
    <div className="reports-layout">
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
          <a href="#" className="menu-item">Leave Requests</a>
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

      <main className="reports-main">
        <header className="topbar">
          <div>
            <h2>Reports Dashboard</h2>
            <p>Analyze and monitor your organization</p>
          </div>

          <div className="topbar-profile">
            <span>Admin User</span>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <div className="reports-content">
          <div className="reports-heading">
            <div>
              <h1>Reports & Analytics</h1>
              <p>Get insights into your workforce and business performance.</p>
            </div>

            <div className="report-actions">
              <select defaultValue="2026">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
              <button className="export-button">Export Report</button>
            </div>
          </div>

          <section className="report-stats">
            <div className="report-stat-card">
              <div className="report-stat-icon blue">👥</div>
              <span>Total Employees</span>
              <h2>248</h2>
              <small className="positive">↑ 8.5% from last year</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon green">💰</div>
              <span>Total Payroll</span>
              <h2>$184,500</h2>
              <small className="positive">↑ 5.2% from last month</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon orange">📅</div>
              <span>Leave Requests</span>
              <h2>124</h2>
              <small className="positive">↑ 3.4% from last month</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon purple">⭐</div>
              <span>Average Performance</span>
              <h2>4.6/5</h2>
              <small className="positive">↑ 0.3 from last review</small>
            </div>
          </section>

          <section className="reports-chart-grid">
            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Employees by Department</h3>
                  <p>Workforce distribution across departments</p>
                </div>
              </div>

              <div className="report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentData}>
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

            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Monthly Payroll Trend</h3>
                  <p>Payroll expenses over the year ($ thousands)</p>
                </div>
              </div>

              <div className="report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={payrollData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Leave Request Overview</h3>
                  <p>Distribution of leave request statuses</p>
                </div>
              </div>

              <div className="report-chart pie-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={leaveData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={95}
                      label
                    >
                      {leaveData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="report-panel">
              <div className="panel-heading">
                <div>
                  <h3>Performance Summary</h3>
                  <p>Latest organization performance indicators</p>
                </div>
              </div>

              <div className="performance-summary">
                <div className="performance-item">
                  <div>
                    <span>Excellent Performance</span>
                    <strong>72%</strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill excellent"></div>
                  </div>
                </div>

                <div className="performance-item">
                  <div>
                    <span>Good Performance</span>
                    <strong>20%</strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill good"></div>
                  </div>
                </div>

                <div className="performance-item">
                  <div>
                    <span>Needs Improvement</span>
                    <strong>8%</strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill improvement"></div>
                  </div>
                </div>
              </div>

              <div className="performance-note">
                Performance results are based on the latest completed evaluations.
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Reports;
