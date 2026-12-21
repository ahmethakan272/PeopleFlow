
import "./AddDepartment.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft, Building2 } from "lucide-react";
import { createDepartment } from "../../api/departmentApi";

function AddDepartment() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [managerId, setManagerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Department name is required.");
      return;
    }

    const departmentData = {
      name: name.trim(),
      description: description.trim(),
      managerId: managerId ? Number(managerId) : null,
    };

    try {
      setLoading(true);

      await createDepartment(departmentData);

      alert("Department created successfully!");
      navigate("/departments");
    } catch (err) {
      console.log("Department create error:", err.response || err);
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        `Request failed: ${err.response?.status || "Server bağlantı hatası"}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Add Department"
          subtitle="Create a new department in your organization."
        />

        <section className="dashboard-content">
          <div className="add-department-top-actions">
            <div className="add-department-breadcrumb">
              <Link to="/departments">Departments</Link>
              <span>/</span>
              <strong>Add Department</strong>
            </div>

            <Link
              to="/departments"
              className="add-department-back-button"
            >
              <ArrowLeft size={16} />
              Back to Departments
            </Link>
          </div>

          <div className="add-department-heading">
            <h2>Create New Department</h2>
            <p>
              Enter the details below to add a new company department.
            </p>
          </div>

          <form
            className="add-department-form"
            onSubmit={handleSubmit}
          >
            <div className="add-department-section">
              <div className="add-department-section-heading">
                <div className="add-department-icon">
                  <Building2 size={20} />
                </div>
                <div>
                  <h3>Department Information</h3>
                  <p>Basic information about the department.</p>
                </div>
              </div>

              <div className="add-department-grid">
                <div className="add-department-field">
                  <label>Department Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Engineering"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="add-department-field">
                  <label>Department Manager ID</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter employee ID (optional)"
                    value={managerId}
                    onChange={(e) => setManagerId(e.target.value)}
                  />
                </div>

                <div className="add-department-field full-width">
                  <label>Department Description</label>
                  <textarea
                    rows="4"
                    placeholder="Write a short description about this department..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={500}
                  />
                </div>
              </div>
            </div>

            {error && (
              <p style={{ color: "#dc2626", marginTop: "12px" }}>
                {error}
              </p>
            )}

            <div className="add-department-actions">
              <Link
                to="/departments"
                className="add-department-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="add-department-save"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Department"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddDepartment;
