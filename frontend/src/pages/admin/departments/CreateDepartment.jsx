import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Building2, Plus } from "lucide-react";
import api from "../../../api/axios";
import "./DepartmentForm.css";

function CreateDepartment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    managerId: "",
  });

  const [managers, setManagers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [managersLoading, setManagersLoading] = useState(true);

  useEffect(() => {
    const fetchManagers = async () => {
      try {
        setManagersLoading(true);

        const response = await api.get("/users");

        const managerUsers = response.data.filter(
          (user) =>
            user.enabled &&
            user.roles?.includes("MANAGER") &&
            user.employee?.id
        );

        setManagers(managerUsers);
      } catch (err) {
        console.error("Managers could not be loaded:", err);
        setError("Manager list could not be loaded.");
      } finally {
        setManagersLoading(false);
      }
    };

    fetchManagers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (formData.name.trim().length > 100) {
      setError("Department name cannot exceed 100 characters.");
      return;
    }

    if (formData.description.trim().length > 500) {
      setError("Description cannot exceed 500 characters.");
      return;
    }

    const requestData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      managerId: formData.managerId
        ? Number(formData.managerId)
        : null,
    };

    try {
      setLoading(true);

      await api.post("/departments", requestData);

      navigate("/admin/departments");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Department could not be created. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="department-form-page">
      <button
        type="button"
        className="department-back-btn"
        onClick={() => navigate("/admin/departments")}
      >
        <ArrowLeft size={17} />
        Back to Departments
      </button>

      <div className="department-form-heading">
        <div className="department-form-heading-icon">
          <Building2 size={24} />
        </div>

        <div>
          <h1>Create Department</h1>
          <p>Add a new department to your organization.</p>
        </div>
      </div>

      <div className="department-form-card">
        <div className="department-form-section">
          <h2>Department Information</h2>
          <p>Enter the details of the new department below.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="department-form-grid">
            <label>
              Department Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Engineering"
                maxLength={100}
                required
              />
            </label>

            <label>
              Department Manager (Optional)
              <select
                name="managerId"
                value={formData.managerId}
                onChange={handleChange}
                disabled={managersLoading}
              >
                <option value="">
                  {managersLoading
                    ? "Loading managers..."
                    : "No manager selected"}
                </option>

                {managers.map((manager) => (
                  <option
                    key={manager.employee.id}
                    value={manager.employee.id}
                  >
                    {manager.employee.firstName}{" "}
                    {manager.employee.lastName} ({manager.username})
                  </option>
                ))}
              </select>

              {!managersLoading && managers.length === 0 && (
                <small>No active managers with employee records found.</small>
              )}
            </label>

            <label className="department-description-field">
              Description
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the department"
                rows={4}
                maxLength={500}
              />
            </label>
          </div>

          {error && (
            <p className="department-form-error">{error}</p>
          )}

          <div className="department-form-actions">
            <button
              type="button"
              className="department-form-cancel"
              onClick={() => navigate("/admin/departments")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="department-form-submit"
              disabled={loading || managersLoading}
            >
              <Plus size={17} />
              {loading ? "Creating..." : "Create Department"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateDepartment;