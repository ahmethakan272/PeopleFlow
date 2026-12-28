
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { addEmployee } from "./employeesData";
import "./CreateEmployee.css";

function CreateEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeNumber: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    employmentStatus: "ACTIVE",
    hireDate: "",
    manager: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const employees = JSON.parse(
      localStorage.getItem("peopleflow_hr_employees") || "[]"
    );

    const duplicate = employees.some(
      (employee) =>
        employee.employeeNumber.toLowerCase() ===
        formData.employeeNumber.trim().toLowerCase()
    );

    if (duplicate) {
      setError("This employee number already exists.");
      return;
    }

    addEmployee(formData);
    navigate("/hr/employees");
  };

  return (
    <div className="hr-create-employee-page">
      <div className="hr-create-employee-header">
        <div>
          <button
            className="hr-create-back-btn"
            onClick={() => navigate("/hr/employees")}
            type="button"
          >
            <ArrowLeft size={17} />
            Back to Employees
          </button>

          <h1>Add Employee</h1>
          <p>Create a new employee record.</p>
        </div>
      </div>

      <form className="hr-create-employee-form" onSubmit={handleSubmit}>
        <div className="hr-create-section">
          <h2>Personal Information</h2>

          <div className="hr-create-grid">
            <div className="hr-create-field">
              <label>First Name *</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Last Name *</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Phone</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>
        </div>

        <div className="hr-create-section">
          <h2>Employment Information</h2>

          <div className="hr-create-grid">
            <div className="hr-create-field">
              <label>Employee Number *</label>
              <input
                name="employeeNumber"
                value={formData.employeeNumber}
                onChange={handleChange}
                placeholder="e.g. EMP-1004"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="IT">IT</option>
                <option value="Marketing">Marketing</option>
                <option value="Operations">Operations</option>
                <option value="Sales">Sales</option>
              </select>
            </div>

            <div className="hr-create-field">
              <label>Position *</label>
              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="Enter position"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Manager</label>
              <input
                name="manager"
                value={formData.manager}
                onChange={handleChange}
                placeholder="Enter manager name"
              />
            </div>

            <div className="hr-create-field">
              <label>Hire Date *</label>
              <input
                type="date"
                name="hireDate"
                value={formData.hireDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Employment Status</label>
              <select
                name="employmentStatus"
                value={formData.employmentStatus}
                onChange={handleChange}
              >
                <option value="ACTIVE">Active</option>
                <option value="ON_LEAVE">On Leave</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {error && <p className="hr-create-error">{error}</p>}

        <div className="hr-create-form-actions">
          <button
            type="button"
            className="hr-create-cancel-btn"
            onClick={() => navigate("/hr/employees")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-create-save-btn">
            <Save size={17} />
            Save Employee
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateEmployee;
