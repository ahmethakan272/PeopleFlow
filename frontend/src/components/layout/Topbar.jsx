import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";
import api from "../../api/axios";
import "./Topbar.css";

function Topbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user?.id) return;

    const fetchUnreadCount = async () => {
      try {
        const response = await api.get(
          `/notifications/user/${user.id}/unread/count`
        );

        setUnreadCount(response.data);
      } catch (error) {
        console.error("Bildirim sayısı alınamadı:", error);
      }
    };

    fetchUnreadCount();

    window.addEventListener("focus", fetchUnreadCount);
    window.addEventListener("notificationsUpdated", fetchUnreadCount);

    return () => {
      window.removeEventListener("focus", fetchUnreadCount);
      window.removeEventListener("notificationsUpdated", fetchUnreadCount);
    };
  }, [user?.id]);

  return (
    <header className="topbar">
      <div className="topbar-welcome">
        Welcome, {user?.username || "User"}
      </div>

      <div className="topbar-actions">
        <button
          className="topbar-notification"
          type="button"
          aria-label={`Notifications, ${unreadCount} unread`}
          onClick={() => navigate("/notifications")}
        >
          <Bell size={19} strokeWidth={1.8} />

          {unreadCount > 0 && (
            <span className="notification-badge">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </button>

        <button
          className="topbar-user"
          type="button"
          onClick={() => navigate("/profile")}
          aria-label="My Profile"
        >
          <span className="topbar-avatar">
            {user?.username?.charAt(0).toUpperCase() || "U"}
          </span>

          <span>{user?.username || "User"}</span>
        </button>

        <button
          className="topbar-logout"
          type="button"
          onClick={logout}
        >
          <LogOut size={17} strokeWidth={1.8} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;