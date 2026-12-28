
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, Mail, Phone, Briefcase, Building2, CalendarDays, User } from "lucide-react";
import { getEmployeeById } from "./employeesData";
import "./EmployeeDetails.css";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const employee = getEmployeeById(id);

  if (!employee) {
    return (
      <div className="hr-employee-details">
        <div className="hr-employee-not-found">
          <h2>Employee not found</h2>
          <button onClick={() => navigate("/hr/employees")}>
            Back to Employees
          </button>
        </div>
      </div>
    );
  }

  const fullName = `${employee.firstName} ${employee.lastName}`;
  const status = employee.employmentStatus || "Active";

  return (
    <div className="hr-employee-details">
      <div className="hr-details-header">
        <button
          className="hr-details-back"
          onClick={() => navigate("/hr/employees")}
        >
          <ArrowLeft size={18} />
          Back to Employees
        </button>

        <button
          className="hr-details-edit"
          onClick={() => navigate(`/hr/employees/${employee.id}/edit`)}
        >
          <Edit size={17} />
          Edit Employee
        </button>
      </div>

      <div className="hr-employee-profile">
        <div className="hr-profile-avatar">
          {employee.firstName?.charAt(0)}
          {employee.lastName?.charAt(0)}
        </div>

        <div className="hr-profile-info">
          <h1>{fullName}</h1>
          <p>{employee.position}</p>
          <span className={`hr-profile-status ${status.toLowerCase()}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="hr-details-grid">
        <div className="hr-details-card">
          <h3>Personal Information</h3>

          <div className="hr-detail-item">
            <User size={18} />
            <div>
              <span>Employee Number</span>
              <strong>{employee.employeeNumber || "-"}</strong>
            </div>
          </div>

          <div className="hr-detail-item">
            <Mail size={18} />
            <div>
              <span>Email Address</span>
              <strong>{employee.email || "-"}</strong>
            </div>
          </div>

          <div className="hr-detail-item">
            <Phone size={18} />
            <div>
              <span>Phone Number</span>
              <strong>{employee.phone || "-"}</strong>
            </div>
          </div>
        </div>

        <div className="hr-details-card">
          <h3>Employment Information</h3>

          <div className="hr-detail-item">
            <Building2 size={18} />
            <div>
              <span>Department</span>
              <strong>{employee.department || "-"}</strong>
            </div>
          </div>

          <div className="hr-detail-item">
            <Briefcase size={18} />
            <div>
              <span>Position</span>
              <strong>{employee.position || "-"}</strong>
            </div>
          </div>

          <div className="hr-detail-item">
            <CalendarDays size={18} />
            <div>
              <span>Hire Date</span>
              <strong>{employee.hireDate || "-"}</strong>
            </div>
          </div>

          <div className="hr-detail-item">
            <User size={18} />
            <div>
              <span>Manager</span>
              <strong>{employee.manager || "-"}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;
