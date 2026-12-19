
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

import "../styles/PayrollReports.css";

const monthlyPayroll = [
  { month: "Jan", amount: 145 },
  { month: "Feb", amount: 152 },
  { month: "Mar", amount: 148 },
  { month: "Apr", amount: 165 },
  { month: "May", amount: 172 },
  { month: "Jun", amount: 184 },
];

const departmentPayroll = [
  { department: "Engineering", amount: 48 },
  { department: "Sales", amount: 36 },
  { department: "Marketing", amount: 29 },
  { department: "Finance", amount: 25 },
  { department: "HR", amount: 18 },
  { department: "Operations", amount: 28 },
];

const paymentStatus = [
  { name: "Paid", value: 210 },
  { name: "Pending", value: 28 },
  { name: "Failed", value: 10 },
];

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

const payrollRecords = [
  { id: "PAY-001", employee: "John Anderson", department: "Engineering", base: "$5,500", bonus: "$500", deductions: "$1,200", net: "$4,800", status: "Paid" },
  { id: "PAY-002", employee: "Sarah Williams", department: "HR", base: "$4,200", bonus: "$300", deductions: "$900", net: "$3,600", status: "Paid" },
  { id: "PAY-003", employee: "Michael Brown", department: "Finance", base: "$4,800", bonus: "$200", deductions: "$1,000", net: "$4,000", status: "Pending" },
  { id: "PAY-004", employee: "Emily Davis", department: "Marketing", base: "$5,000", bonus: "$400", deductions: "$1,100", net: "$4,300", status: "Paid" },
  { id: "PAY-005", employee: "Daniel Wilson", department: "Sales", base: "$4,500", bonus: "$600", deductions: "$1,000", net: "$4,100", status: "Failed" },
];

function PayrollReports() {
  return (
    <div className="payroll-reports-layout">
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
          <a href="#" className="menu-item active">Payroll</a>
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

      <main className="payroll-reports-main">
        <header className="topbar">
          <div>
            <h2>Payroll Reports</h2>
            <p>Payroll expenses and payment analytics</p>
          </div>
          <div className="topbar-profile">
            <span>Admin User</span>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <div className="payroll-reports-content">
          <div className="payroll-report-heading">
            <div>
              <h1>Payroll Reports</h1>
              <p>Analyze salary expenses, payments and payroll distribution.</p>
            </div>
            <div className="payroll-report-actions">
              <select defaultValue="2026">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
              <button>Export Report</button>
            </div>
          </div>

          <section className="payroll-report-stats">
            <div className="payroll-report-stat">
              <span>Total Payroll</span>
              <h2>$184,500</h2>
              <small className="payroll-green">↑ 5.2% from last month</small>
            </div>
            <div className="payroll-report-stat">
              <span>Paid Amount</span>
              <h2>$142,300</h2>
              <small>77.1% of total payroll</small>
            </div>
            <div className="payroll-report-stat">
              <span>Pending Payments</span>
              <h2>$32,200</h2>
              <small className="payroll-orange">Awaiting payment</small>
            </div>
            <div className="payroll-report-stat">
              <span>Average Salary</span>
              <h2>$4,850</h2>
              <small>Per employee</small>
            </div>
          </section>

          <section className="payroll-report-charts">
            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Monthly Payroll Trend</h3>
                <p>Total payroll expenses by month ($ thousands)</p>
              </div>
              <div className="payroll-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={monthlyPayroll}>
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

            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Payroll by Department</h3>
                <p>Department payroll expenses ($ thousands)</p>
              </div>
              <div className="payroll-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentPayroll}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 10 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Payment Status</h3>
                <p>Distribution of employee payment records</p>
              </div>
              <div className="payroll-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={paymentStatus}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {paymentStatus.map((entry, index) => (
                        <Cell key={entry.name} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="payroll-report-panel">
              <div className="payroll-panel-heading">
                <h3>Payroll Cost Breakdown</h3>
                <p>Overview of payroll components</p>
              </div>

              <div className="payroll-breakdown">
                <div className="breakdown-item">
                  <div>
                    <span>Base Salaries</span>
                    <strong>$145,000</strong>
                  </div>
                  <div className="breakdown-track">
                    <div className="breakdown-fill base"></div>
                  </div>
                </div>

                <div className="breakdown-item">
                  <div>
                    <span>Bonuses</span>
                    <strong>$18,500</strong>
                  </div>
                  <div className="breakdown-track">
                    <div className="breakdown-fill bonus"></div>
                  </div>
                </div>

                <div className="breakdown-item">
                  <div>
                    <span>Overtime</span>
                    <strong>$12,000</strong>
                  </div>
                  <div className="breakdown-track">
                    <div className="breakdown-fill overtime"></div>
                  </div>
                </div>

                <div className="breakdown-item">
                  <div>
                    <span>Other Earnings</span>
                    <strong>$9,000</strong>
                  </div>
                  <div className="breakdown-track">
                    <div className="breakdown-fill other"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="payroll-report-panel payroll-table-panel">
            <div className="payroll-panel-heading">
              <div>
                <h3>Recent Payroll Records</h3>
                <p>Employee payroll payment details</p>
              </div>
              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div className="payroll-report-table-wrapper">
              <table className="payroll-report-table">
                <thead>
                  <tr>
                    <th>Payroll ID</th>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Base Salary</th>
                    <th>Bonus</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollRecords.map((record) => (
                    <tr key={record.id}>
                      <td>{record.id}</td>
                      <td className="payroll-employee-name">{record.employee}</td>
                      <td>{record.department}</td>
                      <td>{record.base}</td>
                      <td>{record.bonus}</td>
                      <td>{record.deductions}</td>
                      <td className="payroll-net">{record.net}</td>
                      <td>
                        <span className={`payroll-status ${record.status.toLowerCase()}`}>
                          {record.status}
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

export default PayrollReports;
