import "./EditDepartment.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";
import {
  getDepartmentById,
  updateDepartment,
} from "../../api/departmentApi";

function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    managerId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [departmentResponse, employeeResponse] = await Promise.all([
          getDepartmentById(id),
          api.get("/employees"),
        ]);

        const data = departmentResponse.data;

        setDepartment(data);
        setEmployees(employeeResponse.data);

        setFormData({
          name: data.name || "",
          description: data.description || "",
          managerId: data.managerId ? String(data.managerId) : "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Department information could not be loaded."
        );
      } finally {
        setLoading(false);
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

    if (!formData.name.trim()) {
      setError("Department name is required.");
      return;
    }

    setSaving(true);

    try {
      await updateDepartment(id, {
        name: formData.name.trim(),
        description: formData.description.trim(),
        managerId: formData.managerId
          ? Number(formData.managerId)
          : null,
      });

      alert("Department updated successfully.");
      navigate(`/departments/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Department could not be updated."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="edit-department-main">
          <Topbar title="Edit Department" />
          <div className="edit-department-content">
            <p>Loading department information...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="edit-department-main">
          <Topbar title="Edit Department" />
          <div className="edit-department-content">
            <p>{error || "Department not found."}</p>
            <Link to="/departments">
              <ArrowLeft size={16} />
              Back to Departments
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-department-main">
        <Topbar
          title="Edit Department"
          subtitle="Update department information"
        />

        <div className="edit-department-content">
          <div className="edit-department-top-actions">
            <div className="department-breadcrumb">
              <Link to="/departments">Departments</Link>
              <span>/</span>
              <span>{department.name}</span>
              <span>/</span>
              <strong>Edit Department</strong>
            </div>

            <Link
              to={`/departments/${id}`}
              className="edit-department-back-button"
            >
              <ArrowLeft size={16} />
              Back to Department
            </Link>
          </div>

          <div className="edit-department-heading">
            <div>
              <h1>Edit Department</h1>
              <p>Modify the department details below.</p>
            </div>
          </div>

          <form
            className="edit-department-form"
            onSubmit={handleSubmit}
          >
            {error && (
              <div className="form-error">
                {error}
              </div>
            )}

            <section className="edit-department-section">
              <div className="edit-section-heading">
                <h2>Department Information</h2>
                <p>Basic information about the department.</p>
              </div>

              <div className="edit-department-grid">
                <div className="edit-department-field">
                  <label>Department Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="edit-department-field">
                  <label>Department Manager</label>
                  <select
                    name="managerId"
                    value={formData.managerId}
                    onChange={handleChange}
                  >
                    <option value="">No Manager</option>

                    {employees.map((employee) => (
                      <option
                        key={employee.id}
                        value={String(employee.id)}
                      >
                        {employee.firstName} {employee.lastName}
                        {" — "}
                        {employee.employeeNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="edit-department-field full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    rows="5"
                    maxLength={500}
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </section>

            <div className="edit-department-actions">
              <Link
                to={`/departments/${id}`}
                className="edit-cancel-button"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-save-button"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default EditDepartment;
