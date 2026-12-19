
import "../styles/Payrolls.css";

function Payrolls() {
  const payrolls = [
    { id: "PAY-2026-001", name: "John Anderson", department: "Engineering", position: "Senior Developer", salary: "$6,500", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-002", name: "Sarah Williams", department: "Human Resources", position: "HR Manager", salary: "$5,800", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-003", name: "Michael Brown", department: "Finance", position: "Accountant", salary: "$4,200", date: "Dec 01, 2026", status: "Pending" },
    { id: "PAY-2026-004", name: "Emily Davis", department: "Marketing", position: "Marketing Specialist", salary: "$4,600", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-005", name: "David Wilson", department: "Sales", position: "Sales Manager", salary: "$5,200", date: "Dec 01, 2026", status: "Processing" },
    { id: "PAY-2026-006", name: "Sophia Miller", department: "Operations", position: "Operations Analyst", salary: "$4,400", date: "Dec 01, 2026", status: "Paid" },
  ];

  return (
    <div className="payroll-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <h2>PeopleFlow</h2>
        </div>

        <div className="sidebar-section-title">MAIN MENU</div>
        <nav className="sidebar-menu">
          <a href="#" className="sidebar-link">▦ <span>Dashboard</span></a>
          <a href="#" className="sidebar-link">♙ <span>Employees</span></a>
          <a href="#" className="sidebar-link">▤ <span>Departments</span></a>
          <a href="#" className="sidebar-link">▣ <span>Leave Requests</span></a>
          <a href="#" className="sidebar-link active">＄ <span>Payroll</span></a>
          <a href="#" className="sidebar-link">☆ <span>Performance</span></a>
          <a href="#" className="sidebar-link">▥ <span>Reports</span></a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#" className="sidebar-link">⚙ <span>Settings</span></a>
          <a href="#" className="sidebar-link">↪ <span>Logout</span></a>
        </div>
      </aside>

      <main className="payroll-main">
        <header className="topbar">
          <div>
            <h3>Payroll Management</h3>
            <p>Manage employee salaries and payments</p>
          </div>
          <div className="topbar-profile">
            <div className="notification-icon">♧</div>
            <div className="profile-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="payroll-content">
          <div className="payroll-heading">
            <div>
              <h1>Payroll</h1>
              <p>View and manage all employee payroll records.</p>
            </div>
            <button className="payroll-primary-btn">+ Create Payroll</button>
          </div>

          <div className="payroll-stats">
            <div className="payroll-stat-card">
              <div className="payroll-stat-icon blue">＄</div>
              <div><span>Total Payroll</span><h2>$184,500</h2><small>December 2026</small></div>
            </div>
            <div className="payroll-stat-card">
              <div className="payroll-stat-icon green">✓</div>
              <div><span>Paid Payrolls</span><h2>$142,300</h2><small>77% of total</small></div>
            </div>
            <div className="payroll-stat-card">
              <div className="payroll-stat-icon orange">◷</div>
              <div><span>Pending Payments</span><h2>$32,200</h2><small>Awaiting payment</small></div>
            </div>
            <div className="payroll-stat-card">
              <div className="payroll-stat-icon purple">♙</div>
              <div><span>Employees</span><h2>248</h2><small>Active employees</small></div>
            </div>
          </div>

          <div className="payroll-table-panel">
            <div className="payroll-table-header">
              <div>
                <h2>Payroll Records</h2>
                <p>Recent employee salary payments</p>
              </div>
              <button className="payroll-export-btn">↓ Export</button>
            </div>

            <div className="payroll-filters">
              <input type="text" placeholder="Search employee or payroll ID..." />
              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option>Engineering</option>
                <option>Human Resources</option>
                <option>Finance</option>
                <option>Marketing</option>
                <option>Sales</option>
              </select>
              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Processing</option>
              </select>
            </div>

            <div className="payroll-table-wrapper">
              <table className="payroll-table">
                <thead>
                  <tr>
                    <th>Payroll ID</th>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Payment Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payrolls.map((payroll) => (
                    <tr key={payroll.id}>
                      <td className="payroll-id">{payroll.id}</td>
                      <td>
                        <div className="payroll-employee">
                          <div className="payroll-employee-avatar">{payroll.name.split(" ").map(n => n[0]).join("")}</div>
                          <div><strong>{payroll.name}</strong><span>{payroll.position}</span></div>
                        </div>
                      </td>
                      <td>{payroll.department}</td>
                      <td className="payroll-salary">{payroll.salary}</td>
                      <td>{payroll.date}</td>
                      <td><span className={`payroll-status ${payroll.status.toLowerCase()}`}>{payroll.status}</span></td>
                      <td><button className="payroll-view-btn">View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="payroll-pagination">
              <span>Showing 1–6 of 248 payroll records</span>
              <div><button disabled>Previous</button><button className="selected">1</button><button>2</button><button>3</button><button>Next</button></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Payrolls;
