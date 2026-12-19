
import "../styles/LeaveApproval.css";

function LeaveApproval() {
  const requests = [
    {
      id: "LR-1048",
      employee: "Sarah Williams",
      department: "Engineering",
      type: "Annual Leave",
      dates: "Dec 22 – Dec 26, 2026",
      duration: "5 days",
      submitted: "Dec 10, 2026",
    },
    {
      id: "LR-1047",
      employee: "Michael Brown",
      department: "Marketing",
      type: "Sick Leave",
      dates: "Dec 19 – Dec 20, 2026",
      duration: "2 days",
      submitted: "Dec 12, 2026",
    },
    {
      id: "LR-1046",
      employee: "Emily Davis",
      department: "Finance",
      type: "Personal Leave",
      dates: "Dec 28, 2026",
      duration: "1 day",
      submitted: "Dec 13, 2026",
    },
    {
      id: "LR-1045",
      employee: "James Wilson",
      department: "Sales",
      type: "Annual Leave",
      dates: "Jan 05 – Jan 09, 2027",
      duration: "5 days",
      submitted: "Dec 14, 2026",
    },
  ];

  return (
    <div className="approval-layout">
      <aside className="approval-sidebar">
        <div className="approval-brand">PeopleFlow</div>

        <div className="approval-menu">
          <p className="approval-menu-label">MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#" className="active">Leave Requests</a>
          <a href="#">Payroll</a>
          <a href="#">Performance</a>
          <a href="#">Users</a>

          <p className="approval-menu-label">MANAGEMENT</p>
          <a href="#">Reports</a>
          <a href="#">Settings</a>
        </div>

        <div className="approval-sidebar-bottom">
          <div className="approval-avatar">JD</div>
          <div>
            <strong>John Doe</strong>
            <span>HR Manager</span>
          </div>
        </div>
      </aside>

      <main className="approval-main">
        <header className="approval-topbar">
          <div>
            <span>Pages / Leave Requests /</span>
            <strong>Leave Approval</strong>
          </div>
          <div className="approval-top-profile">
            <span>John Doe</span>
            <div className="approval-avatar">JD</div>
          </div>
        </header>

        <section className="approval-content">
          <div className="approval-heading">
            <div>
              <h1>Leave Approval</h1>
              <p>Review and manage pending employee leave requests.</p>
            </div>
          </div>

          <div className="approval-stats">
            <div className="approval-stat-card">
              <span>Pending Requests</span>
              <strong>12</strong>
              <small>Awaiting your review</small>
            </div>
            <div className="approval-stat-card">
              <span>Approved This Month</span>
              <strong>28</strong>
              <small>Successfully approved</small>
            </div>
            <div className="approval-stat-card">
              <span>Rejected This Month</span>
              <strong>4</strong>
              <small>Requests declined</small>
            </div>
          </div>

          <section className="approval-table-panel">
            <div className="approval-table-heading">
              <div>
                <h2>Pending Requests</h2>
                <p>Leave requests waiting for approval</p>
              </div>
              <span className="approval-count">12 Pending</span>
            </div>

            <div className="approval-filters">
              <input type="text" placeholder="Search employee..." />
              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option>Engineering</option>
                <option>Marketing</option>
                <option>Finance</option>
                <option>Sales</option>
              </select>
              <select defaultValue="all">
                <option value="all">All Leave Types</option>
                <option>Annual Leave</option>
                <option>Sick Leave</option>
                <option>Personal Leave</option>
              </select>
            </div>

            <div className="approval-table-wrapper">
              <table className="approval-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>LEAVE TYPE</th>
                    <th>DATES</th>
                    <th>DURATION</th>
                    <th>SUBMITTED</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <div className="approval-employee">
                          <div className="approval-employee-avatar">
                            {request.employee.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <strong>{request.employee}</strong>
                            <span>{request.department}</span>
                          </div>
                        </div>
                      </td>
                      <td>{request.type}</td>
                      <td>{request.dates}</td>
                      <td>{request.duration}</td>
                      <td>{request.submitted}</td>
                      <td>
                        <div className="approval-actions">
                          <button className="approval-view">View</button>
                          <button className="approval-reject">Reject</button>
                          <button className="approval-approve">Approve</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="approval-pagination">
              <span>Showing 1–4 of 12 requests</span>
              <div>
                <button disabled>Previous</button>
                <button className="approval-page-active">1</button>
                <button>2</button>
                <button>3</button>
                <button>Next</button>
              </div>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default LeaveApproval;
