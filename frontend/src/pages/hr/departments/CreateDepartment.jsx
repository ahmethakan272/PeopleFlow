
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { addDepartment, getDepartments } from "./departmentsData";
import "./CreateDepartment.css";

function CreateDepartment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    manager: "",
    location: "",
    employeeCount: 0,
    status: "Active",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "employeeCount" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const departments = getDepartments();

    const duplicateName = departments.some(
      (department) =>
        department.name.toLowerCase() === formData.name.trim().toLowerCase()
    );

    const duplicateCode = departments.some(
      (department) =>
        department.code.toLowerCase() === formData.code.trim().toLowerCase()
    );

    if (duplicateName) {
      setError("A department with this name already exists.");
      return;
    }

    if (duplicateCode) {
      setError("A department with this code already exists.");
      return;
    }

    if (formData.employeeCount < 0) {
      setError("Employee count cannot be negative.");
      return;
    }

    addDepartment({
      ...formData,
      name: formData.name.trim(),
      code: formData.code.trim().toUpperCase(),
    });

    navigate("/hr/departments");
  };

  return (
    <div className="hr-create-department-page">
      <div className="hr-create-department-header">
        <button
          type="button"
          className="hr-create-back-btn"
          onClick={() => navigate("/hr/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <h1>Create Department</h1>
        <p>Add a new department to the organization.</p>
      </div>

      <form className="hr-create-department-form" onSubmit={handleSubmit}>
        <div className="hr-create-form-section">
          <h3>Department Information</h3>

          <div className="hr-create-form-grid">
            <div className="hr-create-field">
              <label>Department Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Human Resources"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Department Code *</label>
              <input
                name="code"
                value={formData.code}
                onChange={handleChange}
                placeholder="e.g. HR"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Department Manager *</label>
              <input
                name="manager"
                value={formData.manager}
                onChange={handleChange}
                placeholder="Enter manager name"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Head Office"
                required
              />
            </div>

            <div className="hr-create-field">
              <label>Employee Count</label>
              <input
                type="number"
                name="employeeCount"
                min="0"
                value={formData.employeeCount}
                onChange={handleChange}
              />
            </div>

            <div className="hr-create-field">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="hr-create-field full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the department..."
                rows="4"
              />
            </div>
          </div>

          {error && <p className="hr-create-error">{error}</p>}
        </div>

        <div className="hr-create-form-actions">
          <button
            type="button"
            className="hr-create-cancel-btn"
            onClick={() => navigate("/hr/departments")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-create-save-btn">
            <Save size={17} />
            Create Department
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateDepartment;
