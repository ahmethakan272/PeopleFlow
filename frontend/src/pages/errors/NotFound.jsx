
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/login");
    }
  };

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
            onClick={() => navigate("/login")}
          >
            Back to Home
          </button>

          <button
            className="notfound-back-btn"
            onClick={handleBack}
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
