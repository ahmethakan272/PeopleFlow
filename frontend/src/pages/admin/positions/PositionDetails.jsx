import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Network,
  Users,
  FileText,
  CheckCircle2,
  XCircle,
  Calendar,
} from "lucide-react";
import api from "../../../api/axios";
import "./PositionDetails.css";

function PositionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [position, setPosition] = useState(null);
  const [employeeCount, setEmployeeCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosition = async () => {
      try {
        setLoading(true);
        setError("");

        const [positionResponse, countResponse] = await Promise.all([
          api.get(`/positions/${id}`),
          api.get(`/positions/${id}/employee-count`),
        ]);

        setPosition(positionResponse.data);
        setEmployeeCount(countResponse.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load position details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPosition();
  }, [id]);

  if (loading) {
    return (
      <div className="position-details-page">
        <p>Loading position details...</p>
      </div>
    );
  }

  if (error || !position) {
    return (
      <div className="position-details-page">
        <h2>{error || "Position not found"}</h2>
        <button
          className="position-details-back"
          onClick={() => navigate("/admin/positions")}
        >
          <ArrowLeft size={17} />
          Back to Positions
        </button>
      </div>
    );
  }

  return (
    <div className="position-details-page">
      <div className="position-details-header">
        <div>
          <button
            className="position-details-back"
            onClick={() => navigate("/admin/positions")}
          >
            <ArrowLeft size={17} />
            Back to Positions
          </button>

          <h1>Position Details</h1>
          <p>View job position information and assigned employees.</p>
        </div>

        <button
          className="position-details-edit"
          onClick={() => navigate(`/admin/positions/${position.id}/edit`)}
        >
          <Pencil size={17} />
          Edit Position
        </button>
      </div>

      <div className="position-details-profile">
        <div className="position-details-icon">
          <Network size={30} />
        </div>

        <div className="position-details-profile-info">
          <h2>{position.title}</h2>

          <span
            className={`position-details-status ${
              position.active ? "active" : "inactive"
            }`}
          >
            {position.active ? (
              <CheckCircle2 size={14} />
            ) : (
              <XCircle size={14} />
            )}
            {position.active ? "Active Position" : "Inactive Position"}
          </span>
        </div>
      </div>

      <div className="position-details-card">
        <div className="position-details-section-title">
          <FileText size={20} />
          <h2>Position Information</h2>
        </div>

        <div className="position-details-grid">
          <div className="position-details-item">
            <span>
              <Network size={16} />
              Position Title
            </span>
            <strong>{position.title}</strong>
          </div>

          <div className="position-details-item">
            <span>
              <Users size={16} />
              Assigned Employees
            </span>
            <strong>{employeeCount ?? "—"}</strong>
          </div>

          <div className="position-details-item">
            <span>
              <CheckCircle2 size={16} />
              Status
            </span>
            <strong>{position.active ? "Active" : "Inactive"}</strong>
          </div>

          <div className="position-details-item">
            <span>
              <Calendar size={16} />
              Created At
            </span>
            <strong>
              {position.createdAt
                ? new Date(position.createdAt).toLocaleDateString()
                : "—"}
            </strong>
          </div>
        </div>

        <div className="position-details-description">
          <span>Description</span>
          <p>{position.description || "No description provided."}</p>
        </div>
      </div>
    </div>
  );
}

export default PositionDetails;
