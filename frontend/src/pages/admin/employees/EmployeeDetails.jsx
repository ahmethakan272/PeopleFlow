import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Mail,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  UserRound,
  Phone,
  Hash,
  MapPin,
  VenusAndMars,
  CalendarX,
  AtSign,
} from "lucide-react";
import api from "../../../api/axios";
import "./EmployeeDetails.css";

function EmployeeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/employees/${id}`);
        setEmployee(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load employee information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const formatLabel = (value) => {
    if (!value) return "Not specified";

    return value
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  if (loading) {
    return (
      <div className="employee-details-page">
        <p>Loading employee information...</p>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="employee-details-page">
        <h2>{error || "Employee not found."}</h2>
        <button
          className="employee-details-back"
          onClick={() => navigate("/admin/employees")}
        >
          <ArrowLeft size={17} /> Back to Employees
        </button>
      </div>
    );
  }

  const fullName = `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="employee-details-page">
      <button
        className="employee-details-back"
        onClick={() => navigate("/admin/employees")}
      >
        <ArrowLeft size={17} /> Back to Employees
      </button>

      <div className="employee-details-heading">
        <div>
          <h1>Employee Details</h1>
          <p>View employee information and employment details.</p>
        </div>

        <button
          className="employee-details-edit"
          onClick={() => navigate(`/admin/employees/${id}/edit`)}
        >
          <Edit size={17} /> Edit Employee
        </button>
      </div>

      <div className="employee-profile-card">
        <div className="employee-details-avatar">
          {initials || "?"}
        </div>

        <div className="employee-profile-info">
          <h2>{fullName || "Unnamed Employee"}</h2>
          <p>{employee.positionName || "No position assigned"}</p>

          <span
            className={`employee-details-status ${(employee.status || "").toLowerCase()}`}
          >
            {formatLabel(employee.status)}
          </span>
        </div>
      </div>

      <div className="employee-information-card">
        <div className="employee-information-heading">
          <UserRound size={19} />
          <h2>Personal Information</h2>
        </div>

        <div className="employee-information-grid">
          <div className="employee-information-item">
            <span><Mail size={16} /> Email Address</span>
            <strong>{employee.email || "Not specified"}</strong>
          </div>

          <div className="employee-information-item">
            <span><Phone size={16} /> Phone Number</span>
            <strong>{employee.phoneNumber || "Not specified"}</strong>
          </div>

          <div className="employee-information-item">
            <span><Hash size={16} /> National ID</span>
            <strong>{employee.nationalId || "Not specified"}</strong>
          </div>

          <div className="employee-information-item">
            <span><UserRound size={16} /> Gender</span>
            <strong>{formatLabel(employee.gender)}</strong>
          </div>

          <div className="employee-information-item">
            <span><MapPin size={16} /> Address</span>
            <strong>{employee.address || "Not specified"}</strong>
          </div>

          <div className="employee-information-item">
            <span><AtSign size={16} /> Username</span>
            <strong>{employee.username || "No linked user"}</strong>
          </div>
        </div>
      </div>

      <div className="employee-information-card">
        <div className="employee-information-heading">
          <BriefcaseBusiness size={19} />
          <h2>Employment Information</h2>
        </div>

        <div className="employee-information-grid">
          <div className="employee-information-item">
            <span><Hash size={16} /> Employee Number</span>
            <strong>{employee.employeeNumber || "Not specified"}</strong>
          </div>

          <div className="employee-information-item">
            <span><BriefcaseBusiness size={16} /> Position</span>
            <strong>{employee.positionName || "Not assigned"}</strong>
          </div>

          <div className="employee-information-item">
            <span><Building2 size={16} /> Department</span>
            <strong>{employee.departmentName || "Not assigned"}</strong>
          </div>

          <div className="employee-information-item">
            <span><CalendarDays size={16} /> Hire Date</span>
            <strong>{formatDate(employee.hireDate)}</strong>
          </div>

          <div className="employee-information-item">
            <span><CalendarX size={16} /> Termination Date</span>
            <strong>{formatDate(employee.terminationDate)}</strong>
          </div>

          <div className="employee-information-item">
            <span><VenusAndMars size={16} /> Employment Status</span>
            <strong>{formatLabel(employee.status)}</strong>
          </div>

          <div className="employee-information-item">
            <span><CalendarDays size={16} /> Record Created</span>
            <strong>{formatDateTime(employee.createdAt)}</strong>
          </div>

          <div className="employee-information-item">
            <span><CalendarDays size={16} /> Last Updated</span>
            <strong>{formatDateTime(employee.updatedAt)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;
