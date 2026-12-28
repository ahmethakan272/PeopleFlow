
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getDepartmentById,
  getDepartments,
  updateDepartment,
} from "./departmentsData";
import "./EditDepartment.css";

function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const department = getDepartmentById(id);

    if (department) {
      setFormData({
        name: department.name || "",
        code: department.code || "",
        description: department.description || "",
        manager: department.manager || "",
        location: department.location || "",
        employeeCount: department.employeeCount ?? 0,
        status: department.status || "Active",
      });
    }
  }, [id]);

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
        department.id !== id &&
        department.name.toLowerCase() === formData.name.trim().toLowerCase()
    );

    const duplicateCode = departments.some(
      (department) =>
        department.id !== id &&
        department.code.toLowerCase() === formData.code.trim().toLowerCase()
    );

    if (duplicateName) {
      setError("Another department already uses this name.");
      return;
    }

    if (duplicateCode) {
      setError("Another department already uses this code.");
      return;
    }

    if (formData.employeeCount < 0) {
      setError("Employee count cannot be negative.");
      return;
    }

    updateDepartment(id, {
      ...formData,
      name: formData.name.trim(),
      code: formData.code.trim().toUpperCase(),
    });

    navigate("/hr/departments");
  };

  if (formData === null) {
    const department = getDepartmentById(id);

    if (!department) {
      return (
        <div className="hr-edit-department-page">
          <div className="hr-edit-not-found">
            <h2>Department not found</h2>
            <button onClick={() => navigate("/hr/departments")}>
              Back to Departments
            </button>
          </div>
        </div>
      );
    }

    return <p>Loading department...</p>;
  }

  return (
    <div className="hr-edit-department-page">
      <div className="hr-edit-department-header">
        <button
          type="button"
          className="hr-edit-back-btn"
          onClick={() => navigate("/hr/departments")}
        >
          <ArrowLeft size={18} />
          Back to Departments
        </button>

        <h1>Edit Department</h1>
        <p>Update department information.</p>
      </div>

      <form className="hr-edit-department-form" onSubmit={handleSubmit}>
        <div className="hr-edit-form-section">
          <h3>Department Information</h3>

          <div className="hr-edit-form-grid">
            <div className="hr-edit-field">
              <label>Department Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Department Code *</label>
              <input
                name="code"
                value={formData.code}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Department Manager *</label>
              <input
                name="manager"
                value={formData.manager}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-field">
              <label>Employee Count</label>
              <input
                type="number"
                name="employeeCount"
                min="0"
                value={formData.employeeCount}
                onChange={handleChange}
              />
            </div>

            <div className="hr-edit-field">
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

            <div className="hr-edit-field full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              />
            </div>
          </div>

          {error && <p className="hr-edit-error">{error}</p>}
        </div>

        <div className="hr-edit-form-actions">
          <button
            type="button"
            className="hr-edit-cancel-btn"
            onClick={() => navigate("/hr/departments")}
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

export default EditDepartment;
