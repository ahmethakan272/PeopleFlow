
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  MapPin,
  UserRound,
  Hash,
  CalendarCheck,
  FileText,
} from "lucide-react";

import { getDepartmentById } from "./departmentsData";
import "./DepartmentDetails.css";

function DepartmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState(null);

  useEffect(() => {
    setDepartment(getDepartmentById(id));
  }, [id]);

  if (!department) {
    return (
      <div className="manager-department-details-page">
        <button
          className="manager-department-back-button"
          onClick={() => navigate("/manager/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <div className="manager-department-not-found">
          <Building2 size={42} />
          <h2>Department Not Found</h2>
          <p>The department you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  const details = [
    {
      icon: Hash,
      label: "Department Code",
      value: department.code,
    },
    {
      icon: UserRound,
      label: "Department Manager",
      value: department.manager,
    },
    {
      icon: MapPin,
      label: "Location",
      value: department.location,
    },
    {
      icon: Users,
      label: "Number of Employees",
      value: department.employeeCount,
    },
    {
      icon: CalendarCheck,
      label: "Department Status",
      value: department.status,
    },
  ];

  return (
    <div className="manager-department-details-page">
      <div className="manager-department-details-header">
        <button
          className="manager-department-back-button"
          onClick={() => navigate("/manager/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <div>
          <span className="manager-department-details-label">
            Department Details
          </span>
          <h1>{department.name}</h1>
          <p>View department information and organization details.</p>
        </div>
      </div>

      <div className="manager-department-details-card">
        <div className="manager-department-profile">
          <div className="manager-department-profile-icon">
            <Building2 size={32} />
          </div>

          <div>
            <h2>{department.name}</h2>
            <span>{department.code}</span>
          </div>

          <span
            className={`manager-department-status ${
              department.status?.toLowerCase() === "active"
                ? "active"
                : "inactive"
            }`}
          >
            {department.status}
          </span>
        </div>

        <div className="manager-department-details-divider" />

        <div className="manager-department-info-grid">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div className="manager-department-info-item" key={item.label}>
                <div className="manager-department-info-icon">
                  <Icon size={19} />
                </div>

                <div>
                  <span>{item.label}</span>
                  <strong>{item.value || "Not specified"}</strong>
                </div>
              </div>
            );
          })}
        </div>

        <div className="manager-department-description">
          <div className="manager-department-description-title">
            <FileText size={19} />
            <h3>Description</h3>
          </div>

          <p>
            {department.description || "No description available."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default DepartmentDetails;
