import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import api from "../../../api/axios";
import "./UserForm.css";

function CreateUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "EMPLOYEE",
    status: "Active",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    const requestData = {
      username: formData.username.trim(),
      email: formData.email.trim(),
      password: formData.password,
      roles: [formData.role],
      enabled: formData.status === "Active",
    };

    try {
      setLoading(true);

      await api.post("/users", requestData);

      navigate("/admin/users");
    } catch (err) {
      const responseMessage = err.response?.data?.message;

      if (err.response?.status === 400) {
        setError(responseMessage || "Please check the entered information.");
      } else if (err.response?.status === 409) {
        setError(responseMessage || "Username or email already exists.");
      } else {
        setError(
          responseMessage || "User could not be created. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-form-page">
      <div className="user-form-heading">
        <button
          className="user-back-btn"
          type="button"
          onClick={() => navigate("/admin/users")}
        >
          <ArrowLeft size={18} />
          Back to Users
        </button>

        <h1>Create User</h1>
        <p>Create a new account and assign a system role.</p>
      </div>

      <form className="user-form-card" onSubmit={handleSubmit}>
        <div className="user-form-section">
          <h2>Account Information</h2>
          <p>Enter the user's login and contact information.</p>

          <div className="user-form-grid">
            <label>
              Username
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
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
                placeholder="Enter email address"
                maxLength={150}
                required
              />
            </label>

            <label>
              Password
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                minLength={8}
                maxLength={100}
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
                <option value="ADMIN">Administrator</option>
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

          {error && (
            <div className="user-form-error">
              {error}
            </div>
          )}
        </div>

        <div className="user-form-actions">
          <button
            type="button"
            className="user-form-cancel"
            onClick={() => navigate("/admin/users")}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="user-form-submit"
            disabled={loading}
          >
            <Save size={17} />
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateUser;
