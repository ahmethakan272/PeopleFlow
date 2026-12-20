
import { Link } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";
import "./Topbar.css";

function Topbar({ title, subtitle }) {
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
          <div className="user-avatar">A</div>
          <span>Admin User</span>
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
