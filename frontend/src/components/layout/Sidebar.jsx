import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ role, menuItems }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">P</div>
        <span>PeopleFlow</span>
      </div>

      <div className="sidebar-role">
        {role} PANEL
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              {Icon && <Icon size={18} strokeWidth={1.8} />}
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;