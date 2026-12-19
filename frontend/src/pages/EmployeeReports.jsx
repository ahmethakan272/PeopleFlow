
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
} from "recharts";

import "../styles/EmployeeReports.css";

const departmentData = [
  { department: "Engineering", employees: 65 },
  { department: "Sales", employees: 58 },
  { department: "Marketing", employees: 42 },
  { department: "Finance", employees: 35 },
  { department: "HR", employees: 28 },
  { department: "Operations", employees: 20 },
];

const statusData = [
  { name: "Active", value: 210 },
  { name: "On Leave", value: 25 },
  { name: "Inactive", value: 13 },
];

const COLORS = ["#10B981", "#F59E0B", "#94A3B8"];

const employees = [
  { id: "EMP-001", name: "John Anderson", department: "Engineering", position: "Software Engineer", hireDate: "Jan 15, 2022", status: "Active" },
  { id: "EMP-002", name: "Sarah Williams", department: "Human Resources", position: "HR Specialist", hireDate: "Mar 10, 2021", status: "Active" },
  { id: "EMP-003", name: "Michael Brown", department: "Finance", position: "Financial Analyst", hireDate: "Jun 22, 2023", status: "On Leave" },
  { id: "EMP-004", name: "Emily Davis", department: "Marketing", position: "Marketing Manager", hireDate: "Sep 05, 2020", status: "Active" },
  { id: "EMP-005", name: "Daniel Wilson", department: "Sales", position: "Sales Executive", hireDate: "Feb 18, 2024", status: "Inactive" },
];

function EmployeeReports() {
  return (
    <div className="employee-reports-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <h2>PeopleFlow</h2>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">MAIN MENU</p>
          <a href="#" className="menu-item">Dashboard</a>
          <a href="#" className="menu-item active">Employees</a>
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

      <main className="employee-reports-main">
        <header className="topbar">
          <div>
            <h2>Employee Reports</h2>
            <p>Workforce statistics and employee analytics</p>
          </div>
          <div className="topbar-profile">
            <span>Admin User</span>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <div className="employee-reports-content">
          <div className="employee-report-heading">
            <div>
              <h1>Employee Reports</h1>
              <p>Explore workforce distribution, employee status and hiring information.</p>
            </div>
            <button className="employee-export-button">Export Report</button>
          </div>

          <section className="employee-report-stats">
            <div className="employee-report-stat">
              <span>Total Employees</span>
              <h2>248</h2>
              <small>Across all departments</small>
            </div>
            <div className="employee-report-stat">
              <span>Active Employees</span>
              <h2>210</h2>
              <small className="stat-green">84.7% of workforce</small>
            </div>
            <div className="employee-report-stat">
              <span>New Hires</span>
              <h2>32</h2>
              <small>During this year</small>
            </div>
            <div className="employee-report-stat">
              <span>Average Tenure</span>
              <h2>3.8 Years</h2>
              <small>Company-wide average</small>
            </div>
          </section>

          <section className="employee-report-charts">
            <div className="employee-report-panel">
              <div className="employee-panel-heading">
                <h3>Employees by Department</h3>
                <p>Employee distribution across departments</p>
              </div>
              <div className="employee-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 10 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="employees" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="employee-report-panel">
              <div className="employee-panel-heading">
                <h3>Employee Status Distribution</h3>
                <p>Current employment status overview</p>
              </div>
              <div className="employee-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={entry.name} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="employee-report-panel employee-table-panel">
            <div className="employee-panel-heading">
              <div>
                <h3>Employee Report Details</h3>
                <p>Summary of employee records</p>
              </div>
              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option value="engineering">Engineering</option>
                <option value="hr">Human Resources</option>
                <option value="finance">Finance</option>
              </select>
            </div>

            <div className="employee-report-table-wrapper">
              <table className="employee-report-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Employee Name</th>
                    <th>Department</th>
                    <th>Position</th>
                    <th>Hire Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.id}</td>
                      <td className="employee-name-cell">{employee.name}</td>
                      <td>{employee.department}</td>
                      <td>{employee.position}</td>
                      <td>{employee.hireDate}</td>
                      <td>
                        <span className={`employee-status ${employee.status.toLowerCase().replace(" ", "-")}`}>
                          {employee.status}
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

export default EmployeeReports;
