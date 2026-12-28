import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Pencil, ArrowLeft } from "lucide-react";
import api from "../../../api/axios";
import "./RecruitmentDetails.css";

const statusLabels = {
  APPLIED: "Applied",
  UNDER_REVIEW: "Under Review",
  INTERVIEW_SCHEDULED: "Interview Scheduled",
  INTERVIEWED: "Interviewed",
  OFFER_SENT: "Offer Sent",
  HIRED: "Hired",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn",
};

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function RecruitmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCandidate = async () => {
      setLoading(true);
      setError("");
      setNotFound(false);

      try {
        const response = await api.get(`/recruitments/${id}`);
        setCandidate(response.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
              "Candidate information could not be loaded."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCandidate();
  }, [id]);

  if (loading) {
    return (
      <div className="recruitment-details-page">
        <p>Loading candidate information...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="recruitment-details-page">
        <h2>Candidate not found</h2>
        <button onClick={() => navigate("/admin/recruitments")}>
          Back to Recruitment
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recruitment-details-page">
        <p>{error}</p>
        <button onClick={() => navigate("/admin/recruitments")}>
          Back to Recruitment
        </button>
      </div>
    );
  }

  if (!candidate) return null;

  const fullName = `${candidate.candidateFirstName || ""} ${
    candidate.candidateLastName || ""
  }`.trim();

  const statusLabel = statusLabels[candidate.status] || candidate.status;

  return (
    <div className="recruitment-details-page">
      <div className="recruitment-details-header">
        <div>
          <h1>Candidate Details</h1>
          <p>View candidate application information.</p>
        </div>

        <div className="recruitment-details-actions">
          <button
            className="recruitment-details-back"
            onClick={() => navigate("/admin/recruitments")}
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            className="recruitment-details-edit"
            onClick={() =>
              navigate(`/admin/recruitments/${candidate.id}/edit`)
            }
          >
            <Pencil size={16} />
            Edit Candidate
          </button>
        </div>
      </div>

      <div className="recruitment-details-card">
        <div className="recruitment-candidate-profile">
          <div className="recruitment-details-avatar">
            {fullName.charAt(0).toUpperCase() || "?"}
          </div>

          <div>
            <h2>{fullName || "Unnamed Candidate"}</h2>
            <p>{candidate.email || "—"}</p>
            <span
              className={`recruitment-details-status ${(candidate.status || "unknown").toLowerCase()}`}
            >
              {statusLabel}
            </span>
          </div>
        </div>

        <div className="recruitment-details-grid">
          <div>
            <span>Applied Position</span>
            <strong>{candidate.appliedPosition || "—"}</strong>
          </div>

          <div>
            <span>Related Position</span>
            <strong>{candidate.positionTitle || "—"}</strong>
          </div>

          <div>
            <span>Reviewer</span>
            <strong>{candidate.reviewerName || "—"}</strong>
          </div>

          <div>
            <span>Phone Number</span>
            <strong>{candidate.phoneNumber || "—"}</strong>
          </div>

          <div>
            <span>Application Date</span>
            <strong>{formatDate(candidate.applicationDate)}</strong>
          </div>

          <div>
            <span>Interview Date</span>
            <strong>{formatDate(candidate.interviewDate)}</strong>
          </div>

          <div>
            <span>Application Status</span>
            <strong>{statusLabel}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{candidate.email || "—"}</strong>
          </div>

          <div>
            <span>Notes</span>
            <strong>{candidate.notes || "—"}</strong>
          </div>

          <div>
            <span>Created At</span>
            <strong>
              {candidate.createdAt
                ? new Date(candidate.createdAt).toLocaleString("en-US")
                : "—"}
            </strong>
          </div>

          <div>
            <span>Last Updated</span>
            <strong>
              {candidate.updatedAt
                ? new Date(candidate.updatedAt).toLocaleString("en-US")
                : "—"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecruitmentDetails;
