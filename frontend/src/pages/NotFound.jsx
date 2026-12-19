
import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-card">
        <div className="notfound-number">404</div>

        <span className="notfound-label">PAGE NOT FOUND</span>

        <h1>Oops! Page Not Found</h1>

        <p>
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>

        <div className="notfound-actions">
          <button
            className="notfound-home-btn"
            onClick={() => (window.location.href = "/")}
          >
            Back to Home
          </button>

          <button
            className="notfound-back-btn"
            onClick={() => window.history.back()}
          >
            Go Back
          </button>
        </div>

        <div className="notfound-footer">
          PeopleFlow · Human Resources Management System
        </div>
      </div>
    </div>
  );
}

export default NotFound;
