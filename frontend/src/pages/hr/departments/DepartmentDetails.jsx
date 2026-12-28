
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Building2,
  Users,
  User,
  MapPin,
  Hash,
  FileText,
} from "lucide-react";
import { getDepartmentById } from "./departmentsData";
import "./DepartmentDetails.css";

function DepartmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const department = getDepartmentById(id);

  if (!department) {
    return (
      <div className="hr-department-details">
        <div className="hr-department-not-found">
          <h2>Department not found</h2>
          <button onClick={() => navigate("/hr/departments")}>
            Back to Departments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hr-department-details">
      <div className="hr-department-details-header">
        <button
          className="hr-department-details-back"
          onClick={() => navigate("/hr/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <button
          className="hr-department-details-edit"
          onClick={() =>
            navigate(`/hr/departments/${department.id}/edit`)
          }
        >
          <Edit size={17} />
          Edit Department
        </button>
      </div>

      <div className="hr-department-profile">
        <div className="hr-department-profile-icon">
          <Building2 size={34} />
        </div>

        <div>
          <h1>{department.name}</h1>
          <p>{department.description || "No description available."}</p>
          <span
            className={`hr-department-details-status ${department.status.toLowerCase()}`}
          >
            {department.status}
          </span>
        </div>
      </div>

      <div className="hr-department-details-stats">
        <div className="hr-department-details-stat">
          <Building2 size={22} />
          <div>
            <span>Department Code</span>
            <strong>{department.code || "-"}</strong>
          </div>
        </div>

        <div className="hr-department-details-stat">
          <Users size={22} />
          <div>
            <span>Employees</span>
            <strong>{department.employeeCount ?? 0}</strong>
          </div>
        </div>
      </div>

      <div className="hr-department-information">
        <h3>Department Information</h3>

        <div className="hr-department-information-grid">
          <div className="hr-department-information-item">
            <Hash size={19} />
            <div>
              <span>Department ID</span>
              <strong>{department.id}</strong>
            </div>
          </div>

          <div className="hr-department-information-item">
            <Building2 size={19} />
            <div>
              <span>Department Name</span>
              <strong>{department.name}</strong>
            </div>
          </div>

          <div className="hr-department-information-item">
            <User size={19} />
            <div>
              <span>Department Manager</span>
              <strong>{department.manager || "-"}</strong>
            </div>
          </div>

          <div className="hr-department-information-item">
            <MapPin size={19} />
            <div>
              <span>Location</span>
              <strong>{department.location || "-"}</strong>
            </div>
          </div>

          <div className="hr-department-information-item">
            <Users size={19} />
            <div>
              <span>Employee Count</span>
              <strong>{department.employeeCount ?? 0}</strong>
            </div>
          </div>

          <div className="hr-department-information-item">
            <FileText size={19} />
            <div>
              <span>Description</span>
              <strong>{department.description || "-"}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DepartmentDetails;
