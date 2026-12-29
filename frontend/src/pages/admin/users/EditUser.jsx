
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import api from "../../../api/axios";
import "./UserForm.css";

function EditUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/users/${id}`);
        const user = response.data;

        if (user.roles?.includes("ADMIN")) {
          navigate("/admin/users", { replace: true });
          return;
        }

        setFormData({
          username: user.username || "",
          email: user.email || "",
          role: user.roles?.[0] || "EMPLOYEE",
          status: user.enabled ? "Active" : "Inactive",
        });
      } catch (err) {
        if (err.response?.status === 404) {
          navigate("/admin/users", { replace: true });
        } else {
          setError(
            err.response?.data?.message ||
              "User information could not be loaded."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, navigate]);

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

    const requestData = {
      username: formData.username.trim(),
      email: formData.email.trim(),
      roles: [formData.role],
      enabled: formData.status === "Active",
    };

    try {
      setSaving(true);

      await api.put(`/users/${id}`, requestData);

      navigate("/admin/users");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "User could not be updated. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="user-form-page">Loading user information...</div>;
  }

  if (!formData) {
    return (
      <div className="user-form-page">
        {error || "User information could not be loaded."}
      </div>
    );
  }

  return (
    <div className="user-form-page">
      <div className="user-form-heading">
        <button
          type="button"
          className="user-back-btn"
          onClick={() => navigate("/admin/users")}
        >
          <ArrowLeft size={18} />
          Back to Users
        </button>

        <h1>Edit User</h1>
        <p>Update the user's account information and permissions.</p>
      </div>

      <form className="user-form-card" onSubmit={handleSubmit}>
        <div className="user-form-section">
          <h2>Account Information</h2>
          <p>Update the user's login and access information.</p>

          <div className="user-form-grid">
            <label>
              Username
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                minLength={3}
                maxLength={100}
                required
              />
            </label>

            <label>
              Email Address
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </label>

            <label>
              Role
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="EMPLOYEE">Employee</option>
                <option value="MANAGER">Manager</option>
                <option value="HR">HR</option>
              </select>
            </label>

            <label>
              Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>
          </div>

          {error && <div className="user-form-error">{error}</div>}
        </div>

        <div className="user-form-actions">
          <button
            type="button"
            className="user-form-cancel"
            onClick={() => navigate("/admin/users")}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="user-form-submit"
            disabled={saving}
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditUser;
