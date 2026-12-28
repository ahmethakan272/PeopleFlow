import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Building2, Save } from "lucide-react";
import api from "../../../api/axios";
import "./DepartmentForm.css";

function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    managerId: "",
  });

  const [managers, setManagers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [managersLoading, setManagersLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setManagersLoading(true);
        setError("");
        setNotFound(false);

        const [departmentResponse, usersResponse] = await Promise.all([
          api.get(`/departments/${id}`),
          api.get("/users"),
        ]);

        const department = departmentResponse.data;

        const managerUsers = usersResponse.data.filter(
          (user) =>
            user.enabled &&
            user.roles?.includes("MANAGER") &&
            user.employee?.id
        );

        setManagers(managerUsers);

        setFormData({
          name: department.name || "",
          description: department.description || "",
          managerId: department.managerId ?? "",
        });
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
              "Department could not be loaded."
          );
        }
      } finally {
        setLoading(false);
        setManagersLoading(false);
      }
    };

    fetchData();
  }, [id]);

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
      setSaving(true);

      await api.put(`/departments/${id}`, requestData);

      navigate("/admin/departments");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Department could not be updated. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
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
        <p>Loading department...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="department-form-page">
        <h2>Department not found</h2>
        <button
          type="button"
          className="department-back-btn"
          onClick={() => navigate("/admin/departments")}
        >
          <ArrowLeft size={17} />
          Back to Departments
        </button>
      </div>
    );
  }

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
          <h1>Edit Department</h1>
          <p>Update the department information.</p>
        </div>
      </div>

      <div className="department-form-card">
        <div className="department-form-section">
          <h2>Department Information</h2>
          <p>Make changes to the department details below.</p>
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
                <small>No active managers found.</small>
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
              disabled={saving || managersLoading}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditDepartment;