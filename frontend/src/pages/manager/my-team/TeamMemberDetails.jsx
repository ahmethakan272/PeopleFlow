
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  User,
  Hash,
} from "lucide-react";

import { getTeamMemberById } from "./myTeamData";
import "./TeamMemberDetails.css";

function TeamMemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [member, setMember] = useState(null);

  useEffect(() => {
    setMember(getTeamMemberById(id));
  }, [id]);

  if (!member) {
    return (
      <div className="manager-member-not-found">
        <h2>Team Member Not Found</h2>
        <p>The requested employee could not be found.</p>
        <button onClick={() => navigate("/manager/my-team")}>
          <ArrowLeft size={17} />
          Back to My Team
        </button>
      </div>
    );
  }

  const fullName = `${member.firstName} ${member.lastName}`;
  const initials = `${member.firstName?.[0] || ""}${member.lastName?.[0] || ""}`.toUpperCase();

  return (
    <div className="manager-member-details-page">
      <div className="manager-member-details-header">
        <button
          className="manager-member-back-btn"
          onClick={() => navigate("/manager/my-team")}
        >
          <ArrowLeft size={18} />
          Back to My Team
        </button>

        <span className="manager-member-page-label">Team Member Details</span>
      </div>

      <div className="manager-member-profile-card">
        <div className="manager-member-profile-main">
          <div className="manager-member-large-avatar">{initials}</div>

          <div className="manager-member-profile-info">
            <h1>{fullName}</h1>
            <p>{member.position}</p>
            <span
              className={`manager-member-status ${member.employmentStatus
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
            >
              {member.employmentStatus}
            </span>
          </div>
        </div>

        <div className="manager-member-number">
          <span>Employee Number</span>
          <strong>{member.employeeNumber}</strong>
        </div>
      </div>

      <div className="manager-member-details-grid">
        <section className="manager-member-info-card">
          <h2>Personal Information</h2>

          <div className="manager-member-info-list">
            <div className="manager-member-info-item">
              <Mail size={18} />
              <div>
                <span>Email Address</span>
                <strong>{member.email || "Not provided"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Phone size={18} />
              <div>
                <span>Phone Number</span>
                <strong>{member.phone || "Not provided"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <User size={18} />
              <div>
                <span>Full Name</span>
                <strong>{fullName}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Hash size={18} />
              <div>
                <span>Employee ID</span>
                <strong>{member.employeeNumber}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="manager-member-info-card">
          <h2>Work Information</h2>

          <div className="manager-member-info-list">
            <div className="manager-member-info-item">
              <Building2 size={18} />
              <div>
                <span>Department</span>
                <strong>{member.department}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <BriefcaseBusiness size={18} />
              <div>
                <span>Position</span>
                <strong>{member.position}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <CalendarDays size={18} />
              <div>
                <span>Hire Date</span>
                <strong>
                  {member.hireDate
                    ? new Date(`${member.hireDate}T00:00:00`).toLocaleDateString("en-GB")
                    : "Not provided"}
                </strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <MapPin size={18} />
              <div>
                <span>Work Location</span>
                <strong>{member.location || "Not provided"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <User size={18} />
              <div>
                <span>Manager</span>
                <strong>{member.manager || "Not assigned"}</strong>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TeamMemberDetails;
