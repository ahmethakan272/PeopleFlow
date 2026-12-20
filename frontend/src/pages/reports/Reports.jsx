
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

import { Link } from "react-router-dom";
import {
  Users,
  DollarSign,
  CalendarDays,
  Star,
  Download,
} from "lucide-react";

import "./Reports.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";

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
    <div className="dashboard-layout">
      <Sidebar />

      <main className="reports-main">
        <Topbar
          title="Reports Dashboard"
          subtitle="Analyze and monitor your organization"
        />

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

              <button className="export-button">
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>

          <section className="report-stats">
            <div className="report-stat-card">
              <div className="report-stat-icon blue">
                <Users size={21} />
              </div>
              <span>Total Employees</span>
              <h2>248</h2>
              <small className="positive">↑ 8.5% from last year</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon green">
                <DollarSign size={21} />
              </div>
              <span>Total Payroll</span>
              <h2>$184,500</h2>
              <small className="positive">↑ 5.2% from last month</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon orange">
                <CalendarDays size={21} />
              </div>
              <span>Leave Requests</span>
              <h2>124</h2>
              <small className="positive">↑ 3.4% from last month</small>
            </div>

            <div className="report-stat-card">
              <div className="report-stat-icon purple">
                <Star size={21} />
              </div>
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

          <section className="report-page-links">
            <div className="panel-heading">
              <div>
                <h3>Detailed Reports</h3>
                <p>View detailed reports for each HR module.</p>
              </div>
            </div>

            <div className="report-page-links-grid">
              <Link to="/reports/employees" className="report-page-link">
                Employee Reports →
              </Link>

              <Link to="/reports/leaves" className="report-page-link">
                Leave Reports →
              </Link>

              <Link to="/reports/payrolls" className="report-page-link">
                Payroll Reports →
              </Link>

              <Link to="/reports/performance" className="report-page-link">
                Performance Reports →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Reports;
