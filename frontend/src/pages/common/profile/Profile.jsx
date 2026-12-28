import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Profile.css";

const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { roles = [] } = useAuth();

  const role = roles[0] || "";
  const canEdit = roles.includes("ADMIN") || roles.includes("HR");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/employees/me");
        const employee = response.data;

        setProfile({
          firstName: employee.firstName || "",
          lastName: employee.lastName || "",
          email: employee.email || "",
          phone: employee.phoneNumber || "",
          department: employee.departmentName || "",
          position: employee.positionName || "",
          username: employee.username || "",
          joinDate: formatDate(employee.hireDate),
          address: employee.address || "",
          role,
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
  }, [role]);

  const getDashboardPath = () => {
    if (role === "ADMIN") return "/admin/dashboard";
    if (role === "HR") return "/hr/dashboard";
    if (role === "MANAGER") return "/manager/dashboard";
    if (role === "EMPLOYEE") return "/employee/dashboard";

    return "/";
  };

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  if (error || !profile) {
    return (
      <div className="profile-loading">
        <p>{error || "Profile not found."}</p>
        <button onClick={() => navigate(getDashboardPath())}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <h1>My Profile</h1>
          <p>View and manage your personal information.</p>
        </div>

        <div className="profile-header-actions">
          <button
            type="button"
            className="profile-back-btn"
            onClick={() => navigate(getDashboardPath())}
          >
            <ArrowLeft size={17} />
            Back
          </button>

          {canEdit && (
            <button
              type="button"
              className="profile-edit-btn"
              onClick={() => navigate("/profile/edit")}
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {profile.firstName?.charAt(0)}
            {profile.lastName?.charAt(0)}
          </div>

          <div>
            <h2>
              {profile.firstName} {profile.lastName}
            </h2>
            <p>{profile.position}</p>
            <span className="profile-role">{profile.role}</span>
          </div>
        </div>

        <div>
          <h3>Personal Information</h3>

          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label>First Name</label>
              <input value={profile.firstName} disabled />
            </div>

            <div className="profile-form-group">
              <label>Last Name</label>
              <input value={profile.lastName} disabled />
            </div>

            <div className="profile-form-group">
              <label>Email Address</label>
              <input value={profile.email} disabled />
            </div>

            <div className="profile-form-group">
              <label>Phone Number</label>
              <input value={profile.phone} disabled />
            </div>

            <div className="profile-form-group">
              <label>Department</label>
              <input value={profile.department} disabled />
            </div>

            <div className="profile-form-group">
              <label>Position</label>
              <input value={profile.position} disabled />
            </div>

            <div className="profile-form-group">
              <label>Username</label>
              <input value={profile.username} disabled />
            </div>

            <div className="profile-form-group">
              <label>Join Date</label>
              <input value={profile.joinDate} disabled />
            </div>

            <div className="profile-form-group profile-full-width">
              <label>Address</label>
              <textarea
                rows="3"
                value={profile.address}
                disabled
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
