import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./EditProfile.css";

function EditProfile() {
  const navigate = useNavigate();
  const { roles = [] } = useAuth();

  const canEdit = roles.includes("ADMIN") || roles.includes("HR");

  const [employeeData, setEmployeeData] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!canEdit) {
      navigate("/profile");
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/employees/me");
        const employee = response.data;

        setEmployeeData(employee);

        setFormData({
          firstName: employee.firstName || "",
          lastName: employee.lastName || "",
          email: employee.email || "",
          phone: employee.phoneNumber || "",
          address: employee.address || "",
          department: employee.departmentName || "",
          position: employee.positionName || "",
          username: employee.username || "",
          joinDate: employee.hireDate || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Profile information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [canEdit, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }

    if (!employeeData?.id) {
      setError("Employee ID could not be found.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        nationalId: employeeData.nationalId,
        employeeNumber: employeeData.employeeNumber,
        email: formData.email.trim(),
        phoneNumber: formData.phone.trim(),
        positionId: employeeData.positionId,
        hireDate: employeeData.hireDate,
        terminationDate: employeeData.terminationDate,
        address: formData.address.trim(),
        gender: employeeData.gender,
        status: employeeData.status,
        departmentId: employeeData.departmentId,
        userId: employeeData.userId,
      };

      await api.put(`/employees/${employeeData.id}`, payload);

      navigate("/profile");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Profile could not be updated."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="edit-profile-loading">
        Loading profile...
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="edit-profile-loading">
        <p>{error || "Profile not found."}</p>
        <button onClick={() => navigate("/profile")}>
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="edit-profile-page">
      <div className="edit-profile-header">
        <div>
          <h1>Edit Profile</h1>
          <p>Update your personal information.</p>
        </div>

        <button
          type="button"
          className="edit-profile-back-btn"
          onClick={() => navigate("/profile")}
        >
          <ArrowLeft size={17} />
          Back to Profile
        </button>
      </div>

      {error && (
        <div className="edit-profile-error">
          {error}
        </div>
      )}

      <div className="edit-profile-card">
        <form onSubmit={handleSubmit}>
          <h3>Personal Information</h3>

          <div className="edit-profile-grid">
            <div className="edit-profile-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="edit-profile-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="edit-profile-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="edit-profile-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="edit-profile-group">
              <label>Department</label>
              <input
                value={formData.department}
                disabled
              />
            </div>

            <div className="edit-profile-group">
              <label>Position</label>
              <input
                value={formData.position}
                disabled
              />
            </div>

            <div className="edit-profile-group">
              <label>Username</label>
              <input
                value={formData.username}
                disabled
              />
            </div>

            <div className="edit-profile-group">
              <label>Join Date</label>
              <input
                value={
                  formData.joinDate
                    ? new Date(formData.joinDate).toLocaleDateString("en-GB")
                    : ""
                }
                disabled
              />
            </div>

            <div className="edit-profile-group edit-profile-full">
              <label>Address</label>
              <textarea
                name="address"
                rows="4"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="edit-profile-actions">
            <button
              type="button"
              className="edit-profile-cancel-btn"
              onClick={() => navigate("/profile")}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="edit-profile-save-btn"
              disabled={saving}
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

export default EditProfile;
