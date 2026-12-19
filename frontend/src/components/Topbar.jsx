
import "./Topbar.css";

function Topbar({ title, subtitle }) {
  return (
    <header className="topbar">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <button className="notification-button">♧</button>

        <div className="topbar-profile">
          <div className="user-avatar">A</div>
          <span>Admin User</span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
