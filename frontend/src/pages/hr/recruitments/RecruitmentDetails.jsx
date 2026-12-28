
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  MapPin,
  BriefcaseBusiness,
  Users,
  CalendarDays,
  Building2,
  User,
} from "lucide-react";
import { getRecruitmentById } from "./recruitmentData";
import "./RecruitmentDetails.css";

function RecruitmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recruitment, setRecruitment] = useState(null);

  useEffect(() => {
    setRecruitment(getRecruitmentById(id));
  }, [id]);

  if (!recruitment) {
    return (
      <div className="hr-recruitment-details-not-found">
        <h2>Recruitment Not Found</h2>
        <button onClick={() => navigate("/hr/recruitments")}>
          Back to Recruitments
        </button>
      </div>
    );
  }

  return (
    <div className="hr-recruitment-details-page">
      <div className="hr-recruitment-details-header">
        <button
          className="hr-recruitment-details-back"
          onClick={() => navigate("/hr/recruitments")}
        >
          <ArrowLeft size={18} />
          Back to Recruitments
        </button>

        <div className="hr-recruitment-details-heading">
          <div>
            <div className="hr-recruitment-details-title-row">
              <h1>{recruitment.jobTitle}</h1>
              <span
                className={`hr-recruitment-details-status ${recruitment.status
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
              >
                {recruitment.status}
              </span>
            </div>

            <p>
              {recruitment.id} · {recruitment.department}
            </p>
          </div>

          <button
            className="hr-recruitment-details-edit"
            onClick={() =>
              navigate(`/hr/recruitments/${recruitment.id}/edit`)
            }
          >
            <Edit size={17} />
            Edit Recruitment
          </button>
        </div>
      </div>

      <div className="hr-recruitment-details-stats">
        <div className="hr-recruitment-details-stat">
          <Users size={21} />
          <div>
            <span>Applicants</span>
            <strong>{recruitment.applicants}</strong>
          </div>
        </div>

        <div className="hr-recruitment-details-stat">
          <BriefcaseBusiness size={21} />
          <div>
            <span>Openings</span>
            <strong>{recruitment.openings}</strong>
          </div>
        </div>

        <div className="hr-recruitment-details-stat">
          <CalendarDays size={21} />
          <div>
            <span>Application Deadline</span>
            <strong>{recruitment.deadline || "Not specified"}</strong>
          </div>
        </div>
      </div>

      <div className="hr-recruitment-details-content">
        <section className="hr-recruitment-details-card">
          <h3>Job Information</h3>

          <div className="hr-recruitment-details-info-grid">
            <div className="hr-recruitment-details-info">
              <Building2 size={18} />
              <div>
                <span>Department</span>
                <strong>{recruitment.department}</strong>
              </div>
            </div>

            <div className="hr-recruitment-details-info">
              <BriefcaseBusiness size={18} />
              <div>
                <span>Employment Type</span>
                <strong>{recruitment.employmentType}</strong>
              </div>
            </div>

            <div className="hr-recruitment-details-info">
              <MapPin size={18} />
              <div>
                <span>Location</span>
                <strong>{recruitment.location}</strong>
              </div>
            </div>

            <div className="hr-recruitment-details-info">
              <User size={18} />
              <div>
                <span>Hiring Manager</span>
                <strong>{recruitment.hiringManager}</strong>
              </div>
            </div>

            <div className="hr-recruitment-details-info">
              <CalendarDays size={18} />
              <div>
                <span>Posted Date</span>
                <strong>{recruitment.postedDate}</strong>
              </div>
            </div>

            <div className="hr-recruitment-details-info">
              <CalendarDays size={18} />
              <div>
                <span>Deadline</span>
                <strong>{recruitment.deadline}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="hr-recruitment-details-card">
          <h3>Job Description</h3>
          <p className="hr-recruitment-details-description">
            {recruitment.description || "No description provided."}
          </p>
        </section>

        <section className="hr-recruitment-details-card">
          <h3>Requirements</h3>
          <p className="hr-recruitment-details-description">
            {recruitment.requirements || "No requirements provided."}
          </p>
        </section>
      </div>
    </div>
  );
}

export default RecruitmentDetails;
