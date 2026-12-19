
import "../styles/PerformanceDetails.css";

function PerformanceDetails() {
  const criteria = [
    { name: "Technical Skills", score: 5, comment: "Excellent technical knowledge and problem-solving." },
    { name: "Communication", score: 4, comment: "Communicates clearly with team members." },
    { name: "Teamwork", score: 5, comment: "Works very well with colleagues." },
    { name: "Time Management", score: 4, comment: "Usually delivers tasks on time." },
    { name: "Initiative", score: 4, comment: "Shows initiative when solving problems." },
  ];

  return (
    <div className="performance-details-layout">
      <aside className="performance-details-sidebar">
        <div className="performance-details-brand">PeopleFlow</div>
        <div className="performance-details-menu">
          <p>MAIN MENU</p>
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#">Departments</a>
          <a href="#">Leave Management</a>
          <a href="#">Payroll</a>
          <a className="active" href="#">Performance</a>
          <a href="#">Reports</a>
        </div>
        <div className="performance-details-sidebar-bottom">
          <a href="#">Settings</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      <main className="performance-details-main">
        <header className="performance-details-topbar">
          <div>
            <h2>Performance Details</h2>
            <p>Review employee evaluation results and feedback</p>
          </div>
          <div className="performance-details-user">
            <div className="performance-details-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="performance-details-content">
          <div className="performance-details-breadcrumb">
            <span>Performance</span> / Evaluation Details
          </div>

          <div className="performance-details-heading">
            <div>
              <h1>Evaluation Details</h1>
              <p>Evaluation ID: EVAL-2026-001</p>
            </div>
            <span className="performance-details-completed">Completed</span>
          </div>

          <div className="performance-details-employee-card">
            <div className="performance-details-employee-avatar">JA</div>
            <div className="performance-details-employee-info">
              <h2>John Anderson</h2>
              <p>Software Engineer · Engineering Department</p>
              <span>Employee ID: EMP-001</span>
            </div>
            <div className="performance-details-period">
              <span>Review Period</span>
              <strong>Q4 2026</strong>
            </div>
          </div>

          <div className="performance-details-stats">
            <div className="performance-details-stat">
              <span>Overall Score</span>
              <h2>4.8 <small>/ 5</small></h2>
              <p>Excellent performance</p>
            </div>
            <div className="performance-details-stat">
              <span>Review Date</span>
              <h2>Dec 15</h2>
              <p>2026</p>
            </div>
            <div className="performance-details-stat">
              <span>Reviewer</span>
              <h2>Emily Johnson</h2>
              <p>HR Manager</p>
            </div>
            <div className="performance-details-stat">
              <span>Evaluation Type</span>
              <h2>Quarterly</h2>
              <p>Performance review</p>
            </div>
          </div>

          <div className="performance-details-section">
            <div className="performance-details-section-heading">
              <h2>Performance Criteria</h2>
              <p>Detailed scores and reviewer comments</p>
            </div>

            <div className="performance-details-criteria">
              {criteria.map((item) => (
                <div className="performance-details-criterion" key={item.name}>
                  <div className="performance-details-criterion-top">
                    <strong>{item.name}</strong>
                    <span>{item.score} / 5</span>
                  </div>
                  <div className="performance-details-progress">
                    <div style={{ width: `${item.score * 20}%` }} />
                  </div>
                  <p>{item.comment}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="performance-details-bottom-grid">
            <div className="performance-details-feedback">
              <h3>Strengths & Achievements</h3>
              <ul>
                <li>Excellent technical problem-solving abilities.</li>
                <li>Consistently delivers high-quality work.</li>
                <li>Supports team members and shares knowledge.</li>
              </ul>
            </div>

            <div className="performance-details-feedback">
              <h3>Areas for Improvement</h3>
              <ul>
                <li>Continue developing leadership skills.</li>
                <li>Improve task prioritization.</li>
                <li>Take more ownership of project planning.</li>
              </ul>
            </div>
          </div>

          <div className="performance-details-reviewer-comment">
            <h3>Overall Reviewer Feedback</h3>
            <p>
              John has demonstrated excellent performance throughout this
              quarter. His technical contributions, collaboration, and
              commitment to quality have made a positive impact on the team.
              Continued development in leadership and planning will support
              his future growth.
            </p>
            <span>Emily Johnson · HR Manager</span>
          </div>

          <div className="performance-details-actions">
            <button className="performance-details-back">Back to Performance</button>
            <button className="performance-details-print" onClick={() => window.print()}>
              Print Evaluation
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PerformanceDetails;
