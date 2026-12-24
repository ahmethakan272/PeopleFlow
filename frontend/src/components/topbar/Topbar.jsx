import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";
import "./Topbar.css";
import api from "../../api/axios";

function Topbar({ title, subtitle }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/users/me");
        setUser(response.data);
      } catch (error) {
        console.error("Topbar user could not be loaded:", error);
      }
    };

    fetchUser();
  }, []);

  const displayName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
      user.username ||
      "User"
    : "User";

  const initials = user
    ? `${user.firstName?.charAt(0) || user.username?.charAt(0) || "U"}${user.lastName?.charAt(0) || ""}`.toUpperCase()
    : "U";

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <button
          className="notification-button"
          type="button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} strokeWidth={1.7} />
        </button>

        <Link to="/profile" className="topbar-profile">
          <div className="user-avatar">{initials}</div>
          <span>{displayName}</span>
        </Link>

        <Link to="/login" className="topbar-logout">
          <LogOut size={18} strokeWidth={1.7} />
          <span>Logout</span>
        </Link>
      </div>
    </header>
  );
}

export default Topbar;
