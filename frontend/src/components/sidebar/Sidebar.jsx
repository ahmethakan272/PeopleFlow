
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarDays,
  Wallet,
  TrendingUp,
  UserCog,
  ChartNoAxesColumn,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();
  const path = location.pathname;

  const [collapsed, setCollapsed] = useState(false);

  const isActive = (routes) => {
    return routes.some((route) => {
      if (route === "/dashboard") return path === route;
      return path === route || path.startsWith(route + "/");
    });
  };

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-brand">
        <div className="sidebar-logo">P</div>

        {!collapsed && <span>PeopleFlow</span>}

        <button
          className="sidebar-toggle"
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <PanelLeftClose size={19} />
          )}
        </button>
      </div>

      <div className="sidebar-menu">
        {!collapsed && <p className="menu-title">MAIN MENU</p>}

        <Link
          to="/dashboard"
          className={`menu-item ${isActive(["/dashboard"]) ? "active" : ""}`}
          title={collapsed ? "Dashboard" : ""}
        >
          <LayoutDashboard />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        <Link
          to="/employees"
          className={`menu-item ${isActive(["/employees"]) ? "active" : ""}`}
          title={collapsed ? "Employees" : ""}
        >
          <Users />
          {!collapsed && <span>Employees</span>}
        </Link>

        <Link
          to="/departments"
          className={`menu-item ${isActive(["/departments"]) ? "active" : ""}`}
          title={collapsed ? "Departments" : ""}
        >
          <Building2 />
          {!collapsed && <span>Departments</span>}
        </Link>

        <Link
          to="/leaves"
          className={`menu-item ${
            isActive(["/leaves", "/my-leaves", "/leave-approval"]) ? "active" : ""
          }`}
          title={collapsed ? "Leave Requests" : ""}
        >
          <CalendarDays />
          {!collapsed && <span>Leave Requests</span>}
        </Link>

        <Link
          to="/payrolls"
          className={`menu-item ${
            isActive(["/payrolls", "/my-payrolls"]) ? "active" : ""
          }`}
          title={collapsed ? "Payroll" : ""}
        >
          <Wallet />
          {!collapsed && <span>Payroll</span>}
        </Link>

        <Link
          to="/performance"
          className={`menu-item ${
            isActive(["/performance", "/my-performance"]) ? "active" : ""
          }`}
          title={collapsed ? "Performance" : ""}
        >
          <TrendingUp />
          {!collapsed && <span>Performance</span>}
        </Link>

        {!collapsed && (
          <p className="menu-title management-title">MANAGEMENT</p>
        )}

        <Link
          to="/users"
          className={`menu-item ${isActive(["/users"]) ? "active" : ""}`}
          title={collapsed ? "User Management" : ""}
        >
          <UserCog />
          {!collapsed && <span>User Management</span>}
        </Link>

        <Link
          to="/reports"
          className={`menu-item ${isActive(["/reports"]) ? "active" : ""}`}
          title={collapsed ? "Reports" : ""}
        >
          <ChartNoAxesColumn />
          {!collapsed && <span>Reports</span>}
        </Link>

        <Link
          to="/settings"
          className={`menu-item ${isActive(["/settings"]) ? "active" : ""}`}
          title={collapsed ? "Settings" : ""}
        >
          <Settings />
          {!collapsed && <span>Settings</span>}
        </Link>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">A</div>

          {!collapsed && (
            <div>
              <h4>Admin User</h4>
              <p>Administrator</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
