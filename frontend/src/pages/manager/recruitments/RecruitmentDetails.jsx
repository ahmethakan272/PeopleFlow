import { useNavigate, useParams } from "react-router-dom";
import { getRecruitmentById } from "./recruitmentData";
import "./RecruitmentDetails.css";

function RecruitmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const recruitment = getRecruitmentById(id);

  if (!recruitment) {
    return (
      <div className="recruitment-details-page">
        <h2>Recruitment Not Found</h2>
        <button onClick={() => navigate("/manager/recruitments")}>
          Back to Recruitments
        </button>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch (status) {
      case "Open":
        return "recruitment-detail-open";
      case "Closed":
        return "recruitment-detail-closed";
      case "On Hold":
        return "recruitment-detail-hold";
      default:
        return "";
    }
  };

  return (
    <div className="recruitment-details-page">
      <div className="recruitment-details-header">
        <div>
          <h1>Recruitment Details</h1>
          <p>View the recruitment announcement information.</p>
        </div>

        <button
          className="recruitment-back-btn"
          onClick={() => navigate("/manager/recruitments")}
        >
          Back to Recruitments
        </button>
      </div>

      <div className="recruitment-details-card">
        <div className="recruitment-details-title">
          <div>
            <h2>{recruitment.position}</h2>
            <span>{recruitment.id}</span>
          </div>

          <span
            className={`recruitment-detail-status ${getStatusClass(
              recruitment.status
            )}`}
          >
            {recruitment.status}
          </span>
        </div>

        <div className="recruitment-details-grid">
          <div className="recruitment-detail-item">
            <span>Department</span>
            <strong>{recruitment.department}</strong>
          </div>

          <div className="recruitment-detail-item">
            <span>Location</span>
            <strong>{recruitment.location}</strong>
          </div>

          <div className="recruitment-detail-item">
            <span>Employment Type</span>
            <strong>{recruitment.employmentType}</strong>
          </div>

          <div className="recruitment-detail-item">
            <span>Number of Positions</span>
            <strong>{recruitment.numberOfPositions}</strong>
          </div>

          <div className="recruitment-detail-item">
            <span>Total Applicants</span>
            <strong>{recruitment.applicants}</strong>
          </div>

          <div className="recruitment-detail-item">
            <span>Posted Date</span>
            <strong>{recruitment.postedDate}</strong>
          </div>

          <div className="recruitment-detail-item">
            <span>Closing Date</span>
            <strong>{recruitment.closingDate}</strong>
          </div>
        </div>

        <div className="recruitment-description">
          <h3>Job Description</h3>
          <p>{recruitment.description}</p>
        </div>
      </div>
    </div>
  );
}

export default RecruitmentDetails;