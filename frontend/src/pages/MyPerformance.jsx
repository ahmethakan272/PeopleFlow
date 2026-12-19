
import "../styles/MyPerformance.css";

function MyPerformance() {
  const evaluations = [
    {
      id: "EVAL-2026-001",
      reviewer: "Emily Johnson",
      period: "Q4 2026",
      date: "Dec 15, 2026",
      score: 4.8,
      status: "Completed",
    },
    {
      id: "EVAL-2026-002",
      reviewer: "Michael Brown",
      period: "Q3 2026",
      date: "Sep 20, 2026",
      score: 4.5,
      status: "Completed",
    },
    {
      id: "EVAL-2026-003",
      reviewer: "Emily Johnson",
      period: "Q2 2026",
      date: "Jun 18, 2026",
      score: 4.2,
      status: "Completed",
    },
    {
      id: "EVAL-2026-004",
      reviewer: "Michael Brown",
      period: "Q1 2026",
      date: "Mar 15, 2026",
      score: null,
      status: "In Progress",
    },
  ];

  return (
    <div className="my-performance-layout">
      <aside className="my-performance-sidebar">
        <div className="my-performance-brand">PeopleFlow</div>

        <div className="my-performance-menu">
          <p className="my-performance-menu-title">MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">My Profile</a>
          <a href="#">My Leave Requests</a>
          <a href="#">My Payrolls</a>
          <a className="active" href="#">My Performance</a>
        </div>

        <div className="my-performance-sidebar-bottom">
          <a href="#">Settings</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      <main className="my-performance-main">
        <header className="my-performance-topbar">
          <div>
            <h2>My Performance</h2>
            <p>View your performance and evaluation history</p>
          </div>

          <div className="my-performance-user">
            <div className="my-performance-avatar">JA</div>
            <div>
              <strong>John Anderson</strong>
              <span>Software Engineer</span>
            </div>
          </div>
        </header>

        <section className="my-performance-content">
          <div className="my-performance-welcome">
            <div>
              <span>EMPLOYEE PERFORMANCE</span>
              <h1>Your Growth Matters</h1>
              <p>
                Track your achievements, review feedback, and monitor your
                professional development.
              </p>
            </div>
            <div className="my-performance-welcome-icon">★</div>
          </div>

          <div className="my-performance-stats">
            <div className="my-performance-stat-card">
              <span>Average Score</span>
              <h2>4.5 <small>/ 5</small></h2>
              <p>Across completed evaluations</p>
            </div>

            <div className="my-performance-stat-card">
              <span>Completed Reviews</span>
              <h2>3</h2>
              <p>Performance evaluations</p>
            </div>

            <div className="my-performance-stat-card">
              <span>Pending Reviews</span>
              <h2>1</h2>
              <p>Awaiting completion</p>
            </div>

            <div className="my-performance-stat-card">
              <span>Latest Rating</span>
              <h2>4.8 <small>/ 5</small></h2>
              <p>Q4 2026 evaluation</p>
            </div>
          </div>

          <div className="my-performance-section">
            <div className="my-performance-section-header">
              <div>
                <h2>Performance History</h2>
                <p>Your previous performance evaluations</p>
              </div>

              <select defaultValue="all">
                <option value="all">All Periods</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <div className="my-performance-table-wrapper">
              <table className="my-performance-table">
                <thead>
                  <tr>
                    <th>Evaluation ID</th>
                    <th>Review Period</th>
                    <th>Reviewer</th>
                    <th>Review Date</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {evaluations.map((evaluation) => (
                    <tr key={evaluation.id}>
                      <td>{evaluation.id}</td>
                      <td>{evaluation.period}</td>
                      <td>{evaluation.reviewer}</td>
                      <td>{evaluation.date}</td>
                      <td>
                        {evaluation.score !== null
                          ? `${evaluation.score} / 5`
                          : "—"}
                      </td>
                      <td>
                        <span
                          className={`my-performance-status ${
                            evaluation.status === "Completed"
                              ? "completed"
                              : "progress"
                          }`}
                        >
                          {evaluation.status}
                        </span>
                      </td>
                      <td>
                        <button className="my-performance-view-btn">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="my-performance-bottom-grid">
            <div className="my-performance-info-card">
              <h3>Strengths & Achievements</h3>
              <p>
                Your recent evaluation highlights these areas of strength:
              </p>
              <ul>
                <li>Strong technical problem-solving skills</li>
                <li>Excellent teamwork and collaboration</li>
                <li>Consistent delivery of assigned tasks</li>
              </ul>
            </div>

            <div className="my-performance-info-card">
              <h3>Areas for Improvement</h3>
              <p>Focus areas identified for your continued growth:</p>
              <ul>
                <li>Improve time management</li>
                <li>Develop leadership skills</li>
                <li>Expand technical knowledge</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MyPerformance;
