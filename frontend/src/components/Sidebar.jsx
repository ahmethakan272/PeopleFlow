
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (routes) => {
    return routes.some((route) => {
      if (route === "/dashboard") return path === route;
      return path === route || path.startsWith(route + "/");
    });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">P</div>
        <span>PeopleFlow</span>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">MAIN MENU</p>

        <Link
          to="/dashboard"
          className={`menu-item ${isActive(["/dashboard"]) ? "active" : ""}`}
        >
          <span>▦</span>
          Dashboard
        </Link>

        <Link
          to="/employees"
          className={`menu-item ${isActive(["/employees"]) ? "active" : ""}`}
        >
          <span>♙</span>
          Employees
        </Link>

        <Link
          to="/departments"
          className={`menu-item ${isActive(["/departments"]) ? "active" : ""}`}
        >
          <span>▤</span>
          Departments
        </Link>

        <Link
          to="/leaves"
          className={`menu-item ${
            isActive(["/leaves", "/my-leaves", "/leave-approval"]) ? "active" : ""
          }`}
        >
          <span>▣</span>
          Leave Requests
        </Link>

        <Link
          to="/payrolls"
          className={`menu-item ${
            isActive(["/payrolls", "/my-payrolls"]) ? "active" : ""
          }`}
        >
          <span>▤</span>
          Payroll
        </Link>

        <Link
          to="/performance"
          className={`menu-item ${
            isActive(["/performance", "/my-performance"]) ? "active" : ""
          }`}
        >
          <span>★</span>
          Performance
        </Link>

        <p className="menu-title management-title">MANAGEMENT</p>

        <Link
          to="/users"
          className={`menu-item ${isActive(["/users"]) ? "active" : ""}`}
        >
          <span>♧</span>
          User Management
        </Link>

        <Link
          to="/reports"
          className={`menu-item ${isActive(["/reports"]) ? "active" : ""}`}
        >
          <span>▥</span>
          Reports
        </Link>

        <Link
          to="/settings"
          className={`menu-item ${isActive(["/settings"]) ? "active" : ""}`}
        >
          <span>⚙</span>
          Settings
        </Link>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">A</div>
          <div>
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
