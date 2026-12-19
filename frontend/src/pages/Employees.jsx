
import "../styles/Employees.css";

const employees = [
  {
    id: "EMP001",
    name: "John Anderson",
    email: "john.anderson@company.com",
    department: "Engineering",
    position: "Software Engineer",
    status: "Active",
    initials: "JA",
  },
  {
    id: "EMP002",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@company.com",
    department: "Human Resources",
    position: "HR Manager",
    status: "Active",
    initials: "SM",
  },
  {
    id: "EMP003",
    name: "Michael Brown",
    email: "michael.brown@company.com",
    department: "Marketing",
    position: "Marketing Specialist",
    status: "On Leave",
    initials: "MB",
  },
  {
    id: "EMP004",
    name: "Emily Davis",
    email: "emily.davis@company.com",
    department: "Finance",
    position: "Financial Analyst",
    status: "Active",
    initials: "ED",
  },
  {
    id: "EMP005",
    name: "David Wilson",
    email: "david.wilson@company.com",
    department: "Engineering",
    position: "Backend Developer",
    status: "Inactive",
    initials: "DW",
  },
  {
    id: "EMP006",
    name: "Jessica Taylor",
    email: "jessica.taylor@company.com",
    department: "Sales",
    position: "Sales Executive",
    status: "Active",
    initials: "JT",
  },
];

function Employees() {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">P</div>
          <span>PeopleFlow</span>
        </div>

        <div className="sidebar-menu">
          <p className="menu-title">MAIN MENU</p>

          <a href="#" className="menu-item">
            <span>▦</span> Dashboard
          </a>

          <a href="#" className="menu-item active">
            <span>♙</span> Employees
          </a>

          <a href="#" className="menu-item">
            <span>▤</span> Departments
          </a>

          <a href="#" className="menu-item">
            <span>◷</span> Leave Management
          </a>

          <a href="#" className="menu-item">
            <span>＄</span> Payroll
          </a>

          <a href="#" className="menu-item">
            <span>☆</span> Performance
          </a>

          <p className="menu-title management-title">MANAGEMENT</p>

          <a href="#" className="menu-item">
            <span>♧</span> Users
          </a>

          <a href="#" className="menu-item">
            <span>▥</span> Reports
          </a>

          <a href="#" className="menu-item">
            <span>⚙</span> Settings
          </a>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">AD</div>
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
            <h2>Employees</h2>
            <p>Manage and view all company employees.</p>
          </div>

          <div className="topbar-actions">
            <button className="notification-button">♧</button>
            <div className="topbar-profile">
              <div className="user-avatar">AD</div>
              <span>Admin User</span>
            </div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="employee-summary">
            <div>
              <h2>Employee Directory</h2>
              <p>View, manage and organize your workforce.</p>
            </div>

            <button className="add-employee-button">
              + Add Employee
            </button>
          </div>

          <div className="employee-stats">
            <div className="employee-stat-card">
              <p>Total Employees</p>
              <h2>248</h2>
              <span>Across all departments</span>
            </div>

            <div className="employee-stat-card">
              <p>Active Employees</p>
              <h2>221</h2>
              <span>Currently working</span>
            </div>

            <div className="employee-stat-card">
              <p>On Leave</p>
              <h2>18</h2>
              <span>Currently on leave</span>
            </div>

            <div className="employee-stat-card">
              <p>Inactive Employees</p>
              <h2>9</h2>
              <span>Not currently active</span>
            </div>
          </div>

          <div className="employee-table-panel">
            <div className="employee-table-header">
              <div>
                <h3>All Employees</h3>
                <p>Browse and manage your employees.</p>
              </div>

              <button className="export-button">↓ Export</button>
            </div>

            <div className="employee-filters">
              <input
                type="text"
                placeholder="Search by name, email or ID..."
              />

              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option value="engineering">Engineering</option>
                <option value="hr">Human Resources</option>
                <option value="marketing">Marketing</option>
                <option value="finance">Finance</option>
                <option value="sales">Sales</option>
              </select>

              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="leave">On Leave</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="employee-table-wrapper">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMPLOYEE ID</th>
                    <th>DEPARTMENT</th>
                    <th>POSITION</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="employee-person">
                          <div className="employee-avatar">
                            {employee.initials}
                          </div>
                          <div>
                            <strong>{employee.name}</strong>
                            <span>{employee.email}</span>
                          </div>
                        </div>
                      </td>

                      <td>{employee.id}</td>
                      <td>{employee.department}</td>
                      <td>{employee.position}</td>

                      <td>
                        <span
                          className={`employee-status ${employee.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {employee.status}
                        </span>
                      </td>

                      <td>
                        <button className="employee-action-button">
                          ⋯
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="employee-pagination">
              <span>Showing 1–6 of 248 employees</span>
              <div>
                <button disabled>Previous</button>
                <button className="current-page">1</button>
                <button>2</button>
                <button>3</button>
                <button>Next</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Employees;
