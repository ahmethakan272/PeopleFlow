import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  UserRound,
  FileText,
  Edit,
  Hash,
  Calendar,
} from "lucide-react";
import api from "../../../api/axios";
import "./DepartmentDetails.css";

function DepartmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/departments/${id}`);
        setDepartment(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Department could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading) {
    return (
      <div className="department-details-page">
        <p>Loading department...</p>
      </div>
    );
  }

  if (error || !department) {
    return (
      <div className="department-details-page">
        <div className="department-details-not-found">
          <h2>{error || "Department not found"}</h2>
          <button onClick={() => navigate("/admin/departments")}>
            <ArrowLeft size={17} />
            Back to Departments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="department-details-page">
      <div className="department-details-header">
        <div>
          <button
            className="department-details-back"
            onClick={() => navigate("/admin/departments")}
          >
            <ArrowLeft size={17} />
            Back to Departments
          </button>

          <h1>Department Details</h1>
          <p>View department information and management details.</p>
        </div>

        <button
          className="department-details-edit"
          onClick={() =>
            navigate(`/admin/departments/${department.id}/edit`)
          }
        >
          <Edit size={17} />
          Edit Department
        </button>
      </div>

      <div className="department-details-profile-card">
        <div className="department-details-avatar blue">
          <Building2 size={30} />
        </div>

        <div className="department-details-profile-info">
          <h2>{department.name}</h2>
          <p>{department.description || "No description provided."}</p>
          <span className="department-details-badge">Department</span>
        </div>
      </div>

      <div className="department-details-information-card">
        <div className="department-details-section-heading">
          <FileText size={20} />
          <h2>Department Information</h2>
        </div>

        <div className="department-details-grid">
          <div className="department-details-item">
            <span>
              <Building2 size={16} />
              Department Name
            </span>
            <strong>{department.name}</strong>
          </div>

          <div className="department-details-item">
            <span>
              <Hash size={16} />
              Department ID
            </span>
            <strong>{department.id}</strong>
          </div>

          <div className="department-details-item">
            <span>
              <UserRound size={16} />
              Department Manager
            </span>
            <strong>{department.managerName || "Not assigned"}</strong>
          </div>

          <div className="department-details-item">
            <span>
              <Hash size={16} />
              Manager ID
            </span>
            <strong>{department.managerId ?? "Not assigned"}</strong>
          </div>

          <div className="department-details-item">
            <span>
              <Calendar size={16} />
              Created At
            </span>
            <strong>{formatDate(department.createdAt)}</strong>
          </div>

          <div className="department-details-item">
            <span>
              <Calendar size={16} />
              Last Updated
            </span>
            <strong>{formatDate(department.updatedAt)}</strong>
          </div>
        </div>

        <div className="department-details-description">
          <span>Description</span>
          <p>{department.description || "No description provided."}</p>
        </div>
      </div>
    </div>
  );
}

export default DepartmentDetails;
