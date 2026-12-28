
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { getEmployeeById, updateEmployee } from "./employeesData";
import "./EditEmployee.css";

function EditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const employee = getEmployeeById(id);

    if (employee) {
      setFormData(employee);
    } else {
      setError("Employee not found.");
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const employees = JSON.parse(
      localStorage.getItem("peopleflow_hr_employees") || "[]"
    );

    const duplicate = employees.some(
      (employee) =>
        employee.id !== id &&
        employee.employeeNumber.toLowerCase() ===
          formData.employeeNumber.trim().toLowerCase()
    );

    if (duplicate) {
      setError("This employee number already exists.");
      return;
    }

    updateEmployee(id, formData);
    navigate("/hr/employees");
  };

  if (!formData) {
    return (
      <div className="hr-edit-employee-page">
        <p>{error || "Loading employee..."}</p>
        {error && (
          <button onClick={() => navigate("/hr/employees")}>
            Back to Employees
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="hr-edit-employee-page">
      <div className="hr-edit-employee-header">
        <button
          className="hr-edit-back-btn"
          type="button"
          onClick={() => navigate("/hr/employees")}
        >
          <ArrowLeft size={17} />
          Back to Employees
        </button>

        <h1>Edit Employee</h1>
        <p>Update employee information.</p>
      </div>

      <form className="hr-edit-employee-form" onSubmit={handleSubmit}>
        <section className="hr-edit-section">
          <h2>Personal Information</h2>

          <div className="hr-edit-grid">
            <div className="hr-edit-field">
              <label>First Name *</label>
              <input
                name="firstName"
                value={formData.firstName || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Last Name *</label>
              <input
                name="lastName"
                value={formData.lastName || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Phone</label>
              <input
                name="phone"
                value={formData.phone || ""}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <section className="hr-edit-section">
          <h2>Employment Information</h2>

          <div className="hr-edit-grid">
            <div className="hr-edit-field">
              <label>Employee Number *</label>
              <input
                name="employeeNumber"
                value={formData.employeeNumber || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Department *</label>
              <select
                name="department"
                value={formData.department || ""}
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

            <div className="hr-edit-field">
              <label>Position *</label>
              <input
                name="position"
                value={formData.position || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Manager</label>
              <input
                name="manager"
                value={formData.manager || ""}
                onChange={handleChange}
              />
            </div>

            <div className="hr-edit-field">
              <label>Hire Date *</label>
              <input
                type="date"
                name="hireDate"
                value={formData.hireDate || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Employment Status</label>
              <select
                name="employmentStatus"
                value={formData.employmentStatus || "ACTIVE"}
                onChange={handleChange}
              >
                <option value="ACTIVE">Active</option>
                <option value="ON_LEAVE">On Leave</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
        </section>

        {error && <p className="hr-edit-error">{error}</p>}

        <div className="hr-edit-form-actions">
          <button
            type="button"
            className="hr-edit-cancel-btn"
            onClick={() => navigate("/hr/employees")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-edit-save-btn">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditEmployee;
