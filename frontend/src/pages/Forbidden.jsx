
import "../styles/Forbidden.css";
import { useNavigate } from "react-router-dom";

function Forbidden() {
  const navigate = useNavigate();

  return (
    <div className="forbidden-page">
      <div className="forbidden-card">
        <div className="forbidden-icon">403</div>

        <span className="forbidden-label">ACCESS DENIED</span>

        <h1>Access Forbidden</h1>

        <p>
          You don't have permission to access this page.
          Please contact your administrator if you believe
          this is a mistake.
        </p>

        <div className="forbidden-actions">
          <button
            className="forbidden-home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>

          <button
            className="forbidden-back-btn"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>

        <div className="forbidden-footer">
          PeopleFlow · Human Resources Management System
        </div>
      </div>
    </div>
  );
}

export default Forbidden;
