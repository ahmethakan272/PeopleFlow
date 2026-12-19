
import "../styles/MyPayrolls.css";

function MyPayrolls() {
  const payrolls = [
    { id: "PAY-2026-006", month: "December 2026", base: "$4,500", bonus: "$300", deductions: "$400", net: "$4,400", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-005", month: "November 2026", base: "$4,500", bonus: "$200", deductions: "$400", net: "$4,300", date: "Nov 01, 2026", status: "Paid" },
    { id: "PAY-2026-004", month: "October 2026", base: "$4,500", bonus: "$0", deductions: "$400", net: "$4,100", date: "Oct 01, 2026", status: "Paid" },
    { id: "PAY-2026-003", month: "September 2026", base: "$4,500", bonus: "$150", deductions: "$400", net: "$4,250", date: "Sep 01, 2026", status: "Paid" },
    { id: "PAY-2026-002", month: "August 2026", base: "$4,500", bonus: "$0", deductions: "$400", net: "$4,100", date: "Aug 01, 2026", status: "Paid" },
    { id: "PAY-2026-001", month: "July 2026", base: "$4,500", bonus: "$250", deductions: "$400", net: "$4,350", date: "Jul 01, 2026", status: "Paid" },
  ];

  return (
    <div className="my-payroll-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <h2>PeopleFlow</h2>
        </div>

        <div className="sidebar-section-title">MAIN MENU</div>
        <nav className="sidebar-menu">
          <a href="#" className="sidebar-link">▦ <span>Dashboard</span></a>
          <a href="#" className="sidebar-link">♙ <span>My Profile</span></a>
          <a href="#" className="sidebar-link">▣ <span>My Leave Requests</span></a>
          <a href="#" className="sidebar-link active">＄ <span>My Payrolls</span></a>
          <a href="#" className="sidebar-link">☆ <span>My Performance</span></a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#" className="sidebar-link">⚙ <span>Settings</span></a>
          <a href="#" className="sidebar-link">↪ <span>Logout</span></a>
        </div>
      </aside>

      <main className="my-payroll-main">
        <header className="topbar">
          <div>
            <h3>My Payrolls</h3>
            <p>View your salary and payment history</p>
          </div>
          <div className="topbar-profile">
            <div className="notification-icon">♧</div>
            <div className="profile-avatar">JA</div>
            <div>
              <strong>John Anderson</strong>
              <span>Senior Developer</span>
            </div>
          </div>
        </header>

        <section className="my-payroll-content">
          <div className="my-payroll-heading">
            <div>
              <h1>My Payrolls</h1>
              <p>Review your monthly salary details and payment history.</p>
            </div>
            <button className="my-payroll-download-btn">↓ Download Statement</button>
          </div>

          <div className="my-payroll-profile-card">
            <div className="my-payroll-avatar">JA</div>
            <div className="my-payroll-employee-info">
              <h2>John Anderson</h2>
              <p>Senior Developer · Engineering Department</p>
              <span>Employee ID: EMP-2024-001</span>
            </div>
            <div className="my-payroll-period">
              <span>Current Payroll Period</span>
              <strong>December 2026</strong>
            </div>
          </div>

          <div className="my-payroll-stats">
            <div className="my-payroll-stat-card">
              <div className="my-payroll-stat-icon blue">＄</div>
              <div>
                <span>Monthly Base Salary</span>
                <h2>$4,500</h2>
                <small>Before deductions</small>
              </div>
            </div>
            <div className="my-payroll-stat-card">
              <div className="my-payroll-stat-icon green">↗</div>
              <div>
                <span>Total Bonuses</span>
                <h2>$900</h2>
                <small>Year to date</small>
              </div>
            </div>
            <div className="my-payroll-stat-card">
              <div className="my-payroll-stat-icon orange">−</div>
              <div>
                <span>Total Deductions</span>
                <h2>$4,800</h2>
                <small>Year to date</small>
              </div>
            </div>
            <div className="my-payroll-stat-card">
              <div className="my-payroll-stat-icon purple">✓</div>
              <div>
                <span>Net Paid This Year</span>
                <h2>$25,500</h2>
                <small>After deductions</small>
              </div>
            </div>
          </div>

          <div className="my-payroll-table-panel">
            <div className="my-payroll-table-header">
              <div>
                <h2>Payment History</h2>
                <p>Your recent salary payments</p>
              </div>
              <select defaultValue="2026">
                <option value="2026">Year: 2026</option>
                <option value="2025">Year: 2025</option>
              </select>
            </div>

            <div className="my-payroll-table-wrapper">
              <table className="my-payroll-table">
                <thead>
                  <tr>
                    <th>Payroll Period</th>
                    <th>Base Salary</th>
                    <th>Bonus</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Payment Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payrolls.map((payroll) => (
                    <tr key={payroll.id}>
                      <td>
                        <strong className="my-payroll-month">{payroll.month}</strong>
                        <span className="my-payroll-id">{payroll.id}</span>
                      </td>
                      <td>{payroll.base}</td>
                      <td className="my-payroll-bonus">{payroll.bonus}</td>
                      <td className="my-payroll-deduction">{payroll.deductions}</td>
                      <td className="my-payroll-net">{payroll.net}</td>
                      <td>{payroll.date}</td>
                      <td><span className="my-payroll-status">{payroll.status}</span></td>
                      <td><button className="my-payroll-view-btn">View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="my-payroll-pagination">
              <span>Showing 1–6 of 12 payroll records</span>
              <div>
                <button disabled>Previous</button>
                <button className="selected">1</button>
                <button>2</button>
                <button>Next</button>
              </div>
            </div>
          </div>

          <div className="my-payroll-note">
            <div className="my-payroll-note-icon">i</div>
            <div>
              <strong>Need help with your payroll?</strong>
              <p>If you have questions about your salary, bonuses, or deductions, please contact your HR department.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MyPayrolls;
