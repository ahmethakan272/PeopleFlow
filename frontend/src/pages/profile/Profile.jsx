
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Profile.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";

function Profile() {
  const [employee, setEmployee] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const roles = (() => {
    try {
      return JSON.parse(localStorage.getItem("roles") || "[]");
    } catch {
      return [];
    }
  })();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        // User ve varsa Employee bilgilerini tek istekte getir.
        const userResponse = await api.get("/users/me");

        setUser(userResponse.data);
        setEmployee(userResponse.data.employee || null);
      } catch (err) {
        console.error("Profile could not be loaded:", err);
        setError("Profile information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getStatus = (status) => {
    if (!status) return "-";

    return String(status)
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="profile-page-main">
          <Topbar
            title="My Profile"
            subtitle="View and manage your personal information"
          />
          <div className="profile-page-content">
            <p>Loading profile...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="profile-page-main">
          <Topbar
            title="My Profile"
            subtitle="View and manage your personal information"
          />
          <div className="profile-page-content">
            <p>{error || "Profile information not found."}</p>
          </div>
        </main>
      </div>
    );
  }

  const userRoles = user.roles
    ? user.roles.map((role) => String(role).replace("ROLE_", "")).join(", ")
    : roles.join(", ");

  const userInitials = user.username?.charAt(0).toUpperCase() || "U";

  const fullName = employee
    ? `${employee.firstName || ""} ${employee.lastName || ""}`.trim()
    : "";

  const employeeInitials = employee
    ? `${employee.firstName?.charAt(0) || ""}${employee.lastName?.charAt(0) || ""}`.toUpperCase()
    : "";

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="profile-page-main">
        <Topbar
          title="My Profile"
          subtitle="View and manage your personal information"
        />

        <div className="profile-page-content">
          <div className="profile-breadcrumb">My Profile</div>

          <div className="profile-page-heading">
            <div>
              <h1>My Profile</h1>
              <p>Manage your personal and account information</p>
            </div>

            {employee &&
              (roles.includes("ADMIN") || roles.includes("HR")) && (
                <Link
                  to={`/employees/${employee.id}/edit`}
                  className="profile-edit-btn"
                >
                  ✎ Edit Profile
                </Link>
              )}
          </div>

          <section className="profile-overview-card">
            <div className="profile-large-avatar">
              {employee ? employeeInitials || userInitials : userInitials}
            </div>

            <div className="profile-overview-info">
              <h2>{employee ? fullName || user.username : user.username}</h2>
              <p>{userRoles || "-"}</p>
              <span>
                {employee
                  ? employee.position || "PeopleFlow Account"
                  : "PeopleFlow Account"}
              </span>
            </div>

            <div className="profile-status">
              {user.enabled ? "Active" : "Disabled"}
            </div>
          </section>

          <div className="profile-info-grid">
            <section className="profile-info-card">
              <div className="profile-card-heading">
                <h3>Account Information</h3>
              </div>

              <div className="profile-detail-list">
                <div className="profile-detail-item">
                  <span>Username</span>
                  <strong>{user.username || "-"}</strong>
                </div>

                <div className="profile-detail-item">
                  <span>Email Address</span>
                  <strong>{user.email || "-"}</strong>
                </div>

                <div className="profile-detail-item">
                  <span>Account Role</span>
                  <strong>{userRoles || "-"}</strong>
                </div>

                <div className="profile-detail-item">
                  <span>Account Status</span>
                  <strong className="profile-active-text">
                    {user.enabled ? "Active" : "Disabled"}
                  </strong>
                </div>
              </div>
            </section>

            {employee && (
              <>
                <section className="profile-info-card">
                  <div className="profile-card-heading">
                    <h3>Personal Information</h3>
                  </div>

                  <div className="profile-detail-list">
                    <div className="profile-detail-item">
                      <span>First Name</span>
                      <strong>{employee.firstName || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Last Name</span>
                      <strong>{employee.lastName || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>National ID</span>
                      <strong>{employee.nationalId || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Gender</span>
                      <strong>{employee.gender || "-"}</strong>
                    </div>
                  </div>
                </section>

                <section className="profile-info-card">
                  <div className="profile-card-heading">
                    <h3>Contact Information</h3>
                  </div>

                  <div className="profile-detail-list">
                    <div className="profile-detail-item">
                      <span>Email Address</span>
                      <strong>{employee.email || user.email || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Phone Number</span>
                      <strong>{employee.phoneNumber || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Address</span>
                      <strong>{employee.address || "-"}</strong>
                    </div>
                  </div>
                </section>

                <section className="profile-info-card">
                  <div className="profile-card-heading">
                    <h3>Employment Information</h3>
                  </div>

                  <div className="profile-detail-list">
                    <div className="profile-detail-item">
                      <span>Employee ID</span>
                      <strong>{employee.employeeNumber || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Department</span>
                      <strong>{employee.departmentName || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Position</span>
                      <strong>{employee.position || "-"}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Hire Date</span>
                      <strong>{formatDate(employee.hireDate)}</strong>
                    </div>

                    <div className="profile-detail-item">
                      <span>Termination Date</span>
                      <strong>{formatDate(employee.terminationDate)}</strong>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
