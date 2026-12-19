
import "../styles/Performance.css";

const evaluations = [
  {
    id: "PER-2026-001",
    employee: "John Anderson",
    initials: "JA",
    position: "Software Engineer",
    department: "Engineering",
    reviewer: "Robert Johnson",
    period: "Q2 2026",
    score: 4.8,
    status: "Completed",
  },
  {
    id: "PER-2026-002",
    employee: "Sarah Williams",
    initials: "SW",
    position: "HR Specialist",
    department: "Human Resources",
    reviewer: "Emily Davis",
    period: "Q2 2026",
    score: 4.5,
    status: "Completed",
  },
  {
    id: "PER-2026-003",
    employee: "Michael Brown",
    initials: "MB",
    position: "Marketing Manager",
    department: "Marketing",
    reviewer: "David Wilson",
    period: "Q2 2026",
    score: 0,
    status: "In Progress",
  },
  {
    id: "PER-2026-004",
    employee: "Emily Davis",
    initials: "ED",
    position: "Financial Analyst",
    department: "Finance",
    reviewer: "Robert Johnson",
    period: "Q2 2026",
    score: 4.2,
    status: "Completed",
  },
  {
    id: "PER-2026-005",
    employee: "David Wilson",
    initials: "DW",
    position: "Sales Executive",
    department: "Sales",
    reviewer: "Sarah Williams",
    period: "Q2 2026",
    score: 0,
    status: "Pending",
  },
  {
    id: "PER-2026-006",
    employee: "Olivia Martinez",
    initials: "OM",
    position: "UX Designer",
    department: "Engineering",
    reviewer: "Robert Johnson",
    period: "Q2 2026",
    score: 4.6,
    status: "Completed",
  },
];

function Performance() {
  return (
    <div className="performance-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>PeopleFlow</h2>
          <span>HR Management</span>
        </div>

        <nav className="sidebar-menu">
          <p className="sidebar-label">MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#">Leave Requests</a>
          <a href="#">Payroll</a>
          <a className="active" href="#">Performance</a>

          <p className="sidebar-label">MANAGEMENT</p>
          <a href="#">Users</a>
          <a href="#">Reports</a>
          <a href="#">Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="performance-main">
        <header className="topbar">
          <div>
            <h2>Performance Management</h2>
            <p>Monitor and manage employee performance</p>
          </div>
          <div className="topbar-profile">
            <span>John Doe</span>
            <div className="user-avatar">JD</div>
          </div>
        </header>

        <div className="performance-content">
          <div className="performance-heading">
            <div>
              <h1>Performance Evaluations</h1>
              <p>Review employee performance and evaluation records.</p>
            </div>
            <button className="performance-create-btn">
              + Create Evaluation
            </button>
          </div>

          <div className="performance-stats">
            <div className="performance-stat-card">
              <div className="performance-stat-icon blue">▤</div>
              <div>
                <span>Total Evaluations</span>
                <h2>156</h2>
                <small>All evaluation records</small>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon green">✓</div>
              <div>
                <span>Completed</span>
                <h2>112</h2>
                <small>71.8% completion rate</small>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon orange">◷</div>
              <div>
                <span>In Progress</span>
                <h2>28</h2>
                <small>Currently being reviewed</small>
              </div>
            </div>

            <div className="performance-stat-card">
              <div className="performance-stat-icon purple">★</div>
              <div>
                <span>Average Score</span>
                <h2>4.4/5</h2>
                <small>Across all evaluations</small>
              </div>
            </div>
          </div>

          <div className="performance-table-card">
            <div className="performance-table-header">
              <div>
                <h3>Evaluation Records</h3>
                <p>Employee performance evaluation history</p>
              </div>
              <button className="performance-export-btn">
                Export Report
              </button>
            </div>

            <div className="performance-filters">
              <input
                type="text"
                placeholder="Search employee or evaluation ID..."
              />

              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option>Engineering</option>
                <option>Human Resources</option>
                <option>Marketing</option>
                <option>Finance</option>
                <option>Sales</option>
              </select>

              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option>Completed</option>
                <option>In Progress</option>
                <option>Pending</option>
              </select>

              <select defaultValue="all">
                <option value="all">All Periods</option>
                <option>Q1 2026</option>
                <option>Q2 2026</option>
                <option>Q3 2026</option>
                <option>Q4 2026</option>
              </select>
            </div>

            <div className="performance-table-wrapper">
              <table className="performance-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>DEPARTMENT</th>
                    <th>REVIEWER</th>
                    <th>PERIOD</th>
                    <th>SCORE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {evaluations.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="performance-employee">
                          <div className="employee-avatar">
                            {item.initials}
                          </div>
                          <div>
                            <strong>{item.employee}</strong>
                            <span>{item.position}</span>
                          </div>
                        </div>
                      </td>

                      <td>{item.department}</td>
                      <td>{item.reviewer}</td>
                      <td>{item.period}</td>
                      <td>
                        {item.score > 0 ? (
                          <span className="performance-score">
                            ★ {item.score.toFixed(1)}
                          </span>
                        ) : (
                          <span className="no-score">—</span>
                        )}
                      </td>
                      <td>
                        <span
                          className={`performance-status ${item.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <button className="performance-view-btn">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="performance-pagination">
              <span>Showing 1 to 6 of 156 evaluations</span>
              <div>
                <button disabled>Previous</button>
                <button className="current-page">1</button>
                <button>2</button>
                <button>3</button>
                <button>Next</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Performance;
