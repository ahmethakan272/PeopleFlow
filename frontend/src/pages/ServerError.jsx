
import { useNavigate } from "react-router-dom";
import "../styles/ServerError.css";

function ServerError() {
  const navigate = useNavigate();

  return (
    <div className="server-error-page">
      <div className="server-error-card">
        <div className="server-error-number">500</div>

        <span className="server-error-label">INTERNAL SERVER ERROR</span>

        <h1>Something Went Wrong</h1>

        <p>
          We're experiencing an unexpected problem.
          Please try again later. If the problem continues,
          contact your system administrator.
        </p>

        <div className="server-error-actions">
          <button
            className="server-error-retry-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>

          <button
            className="server-error-home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>

        <div className="server-error-footer">
          PeopleFlow · Human Resources Management System
        </div>
      </div>
    </div>
  );
}

export default ServerError;
