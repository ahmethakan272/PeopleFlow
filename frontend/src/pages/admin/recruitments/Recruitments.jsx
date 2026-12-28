import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  CalendarDays,
  Clock,
  Pencil,
  Trash2,
  Eye,
  BriefcaseBusiness,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Recruitments.css";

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
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function Recruitments() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const canManage = roles.some((role) =>
    ["ADMIN", "HR"].includes(role)
  );
  const canDelete = roles.includes("ADMIN");

  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [positionFilter, setPositionFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRecruitments();
  }, []);

  const fetchRecruitments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/recruitments");
      setCandidates(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Recruitment applications could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  const positions = useMemo(
    () => [
      ...new Set(
        candidates
          .map((item) => item.appliedPosition || item.positionTitle)
          .filter(Boolean)
      ),
    ],
    [candidates]
  );

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const searchValue = search.toLowerCase();

      const fullName =
        `${candidate.candidateFirstName || ""} ${
          candidate.candidateLastName || ""
        }`.toLowerCase();

      const searchMatch =
        fullName.includes(searchValue) ||
        (candidate.email || "").toLowerCase().includes(searchValue);

      const statusMatch =
        statusFilter === "ALL" || candidate.status === statusFilter;

      const candidatePosition =
        candidate.appliedPosition || candidate.positionTitle || "";

      const positionMatch =
        positionFilter === "ALL" ||
        candidatePosition === positionFilter;

      return searchMatch && statusMatch && positionMatch;
    });
  }, [candidates, search, statusFilter, positionFilter]);

  const stats = {
    total: candidates.length,
    reviewing: candidates.filter(
      (item) => item.status === "UNDER_REVIEW"
    ).length,
    interviews: candidates.filter((item) =>
      ["INTERVIEW_SCHEDULED", "INTERVIEWED"].includes(item.status)
    ).length,
    accepted: candidates.filter(
      (item) => item.status === "HIRED"
    ).length,
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    setError("");

    try {
      await api.delete(`/recruitments/${id}`);
      setCandidates((prev) =>
        prev.filter((candidate) => candidate.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Candidate could not be deleted."
      );
    }
  };

  return (
    <div className="recruitments-page">
      <div className="recruitments-header">
        <div>
          <h1>Recruitment</h1>
          <p>Manage candidates and track the hiring process.</p>
        </div>

        {canManage && (
          <button
            className="recruitment-primary-btn"
            onClick={() => navigate("/admin/recruitments/create")}
          >
            <Plus size={18} />
            Add Candidate
          </button>
        )}
      </div>

      {error && <div className="recruitment-form-error">{error}</div>}

      <div className="recruitment-stats">
        <div className="recruitment-stat-card">
          <div className="recruitment-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <span>Total Candidates</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="recruitment-stat-card">
          <div className="recruitment-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>Under Review</span>
            <h3>{stats.reviewing}</h3>
          </div>
        </div>

        <div className="recruitment-stat-card">
          <div className="recruitment-stat-icon purple">
            <CalendarDays size={21} />
          </div>
          <div>
            <span>Interviews</span>
            <h3>{stats.interviews}</h3>
          </div>
        </div>

        <div className="recruitment-stat-card">
          <div className="recruitment-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <span>Hired</span>
            <h3>{stats.accepted}</h3>
          </div>
        </div>
      </div>

      <div className="recruitment-table-card">
        <div className="recruitment-table-header">
          <div>
            <h2>Candidate Applications</h2>
            <p>View and manage all candidate applications.</p>
          </div>

          <div className="recruitment-filters">
            <div className="recruitment-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search candidates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>

            <select
              value={positionFilter}
              onChange={(e) => setPositionFilter(e.target.value)}
            >
              <option value="ALL">All Positions</option>
              {positions.map((position) => (
                <option key={position} value={position}>
                  {position}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="recruitment-table-wrapper">
          <table className="recruitment-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Position</th>
                <th>Applied Date</th>
                <th>Interview Date</th>
                <th>Reviewer</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="recruitment-empty">
                    Loading candidates...
                  </td>
                </tr>
              ) : filteredCandidates.length > 0 ? (
                filteredCandidates.map((candidate) => {
                  const fullName =
                    `${candidate.candidateFirstName || ""} ${
                      candidate.candidateLastName || ""
                    }`.trim();

                  const statusLabel =
                    statusLabels[candidate.status] || candidate.status;

                  const position =
                    candidate.appliedPosition ||
                    candidate.positionTitle ||
                    "—";

                  return (
                    <tr key={candidate.id}>
                      <td>
                        <div className="candidate-cell">
                          <div className="candidate-avatar">
                            {fullName.charAt(0).toUpperCase() || "?"}
                          </div>
                          <div>
                            <strong>{fullName || "Unnamed Candidate"}</strong>
                            <span>{candidate.email}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="candidate-position">
                          <BriefcaseBusiness size={15} />
                          {position}
                        </div>
                      </td>

                      <td>{formatDate(candidate.applicationDate)}</td>
                      <td>{formatDate(candidate.interviewDate)}</td>
                      <td>{candidate.reviewerName || "—"}</td>

                      <td>
                        <span
                          className={`recruitment-status ${(candidate.status || "unknown").toLowerCase()}`}
                        >
                          {statusLabel}
                        </span>
                      </td>

                      <td>
                        <div className="recruitment-actions">
                          <button
                            className="recruitment-icon-btn"
                            title="View Details"
                            onClick={() =>
                              navigate(`/admin/recruitments/${candidate.id}`)
                            }
                          >
                            <Eye size={16} />
                          </button>

                          {canManage && (
                            <button
                              className="recruitment-icon-btn edit"
                              title="Edit"
                              onClick={() =>
                                navigate(
                                  `/admin/recruitments/${candidate.id}/edit`
                                )
                              }
                            >
                              <Pencil size={16} />
                            </button>
                          )}

                          {canDelete && (
                            <button
                              className="recruitment-icon-btn delete"
                              title="Delete"
                              onClick={() => handleDelete(candidate.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="recruitment-empty">
                    No candidates found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="recruitment-table-footer">
          Showing {filteredCandidates.length} of {candidates.length} candidates
        </div>
      </div>
    </div>
  );
}

export default Recruitments;
