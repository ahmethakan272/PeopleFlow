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
  Clock,
} from "lucide-react";

import api from "../../../api/axios";
import "./TeamMemberDetails.css";

function TeamMemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMember = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/employees/${id}`);
        setMember(response.data);
      } catch (err) {
        console.error("Failed to fetch team member:", err);
        setError(
          err.response?.data?.message ||
            "The requested employee could not be found."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMember();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatDateTime = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleString("en-GB");
  };

  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .toLowerCase()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const getStatusClass = (status) => {
    return (status || "unknown")
      .toLowerCase()
      .replaceAll("_", "-");
  };

  if (loading) {
    return (
      <div className="manager-member-not-found">
        <p>Loading team member details...</p>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="manager-member-not-found">
        <h2>Team Member Not Found</h2>
        <p>{error || "The requested employee could not be found."}</p>
        <button onClick={() => navigate("/manager/my-team")}>
          <ArrowLeft size={17} />
          Back to My Team
        </button>
      </div>
    );
  }

  const fullName =
    `${member.firstName || ""} ${member.lastName || ""}`.trim();

  const initials =
    `${member.firstName?.[0] || ""}${member.lastName?.[0] || ""}`.toUpperCase();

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

        <span className="manager-member-page-label">
          Team Member Details
        </span>
      </div>

      <div className="manager-member-profile-card">
        <div className="manager-member-profile-main">
          <div className="manager-member-large-avatar">{initials}</div>

          <div className="manager-member-profile-info">
            <h1>{fullName || "Unnamed Employee"}</h1>
            <p>{member.positionName || "No position assigned"}</p>

            <span
              className={`manager-member-status ${getStatusClass(
                member.status
              )}`}
            >
              {formatStatus(member.status)}
            </span>
          </div>
        </div>

        <div className="manager-member-number">
          <span>Employee Number</span>
          <strong>{member.employeeNumber || "—"}</strong>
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
                <strong>{member.phoneNumber || "Not provided"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <User size={18} />
              <div>
                <span>Full Name</span>
                <strong>{fullName || "—"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Hash size={18} />
              <div>
                <span>Employee ID</span>
                <strong>{member.employeeNumber || "—"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <User size={18} />
              <div>
                <span>Gender</span>
                <strong>{member.gender || "Not provided"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <MapPin size={18} />
              <div>
                <span>Address</span>
                <strong>{member.address || "Not provided"}</strong>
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
                <strong>{member.departmentName || "Not assigned"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <BriefcaseBusiness size={18} />
              <div>
                <span>Position</span>
                <strong>{member.positionName || "Not assigned"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <CalendarDays size={18} />
              <div>
                <span>Hire Date</span>
                <strong>{formatDate(member.hireDate)}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <CalendarDays size={18} />
              <div>
                <span>Termination Date</span>
                <strong>{formatDate(member.terminationDate)}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <User size={18} />
              <div>
                <span>Username</span>
                <strong>{member.username || "No linked account"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Hash size={18} />
              <div>
                <span>Position ID</span>
                <strong>{member.positionId ?? "—"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Hash size={18} />
              <div>
                <span>Department ID</span>
                <strong>{member.departmentId ?? "—"}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Clock size={18} />
              <div>
                <span>Created At</span>
                <strong>{formatDateTime(member.createdAt)}</strong>
              </div>
            </div>

            <div className="manager-member-info-item">
              <Clock size={18} />
              <div>
                <span>Last Updated</span>
                <strong>{formatDateTime(member.updatedAt)}</strong>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TeamMemberDetails;
