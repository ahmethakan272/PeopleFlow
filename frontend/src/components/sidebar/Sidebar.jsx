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
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();
  const path = location.pathname;

  const [collapsed, setCollapsed] = useState(false);

  const storedRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  const roles = Array.isArray(storedRoles) ? storedRoles : [storedRoles];

  const isAdmin = roles.includes("ADMIN");
  const isHR = roles.includes("HR");
  const isManager = roles.includes("MANAGER");
  const isEmployee = roles.includes("EMPLOYEE");

  const isActive = (routes) => {
    return routes.some((route) => {
      if (route === "/dashboard") return path === route;
      return path === route || path.startsWith(route + "/");
    });
  };

  const showEmployees = isAdmin || isHR;
  const showManagerEmployees = isManager;
  const showDepartments = isAdmin || isHR;
  const showLeaveRequests = isAdmin || isHR;
  const showLeaveApproval = isAdmin || isHR;
  const showManagerLeaveApproval = isManager;
  const showMyLeaves = isEmployee;
  const showPayroll = isAdmin || isHR;
  const showMyPayroll = isEmployee || isManager;
  const showPerformance = isAdmin || isHR || isManager;
  const showMyPerformance = isEmployee;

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

        {(isAdmin || isHR) && (
          <Link
            to="/dashboard"
            className={`menu-item ${isActive(["/dashboard"]) ? "active" : ""}`}
            title={collapsed ? "Dashboard" : ""}
          >
            <LayoutDashboard />
            {!collapsed && <span>Dashboard</span>}
          </Link>
        )}

        {showEmployees && (
          <Link
            to="/employees"
            className={`menu-item ${isActive(["/employees"]) ? "active" : ""}`}
            title={collapsed ? "Employees" : ""}
          >
            <Users />
            {!collapsed && <span>Employees</span>}
          </Link>
        )}

        {showManagerEmployees && (
          <Link
            to="/manager/employees"
            className={`menu-item ${isActive(["/manager/employees"]) ? "active" : ""}`}
            title={collapsed ? "Department Employees" : ""}
          >
            <Users />
            {!collapsed && <span>Department Employees</span>}
          </Link>
        )}

        {showDepartments && (
          <Link
            to="/departments"
            className={`menu-item ${isActive(["/departments"]) ? "active" : ""}`}
            title={collapsed ? "Departments" : ""}
          >
            <Building2 />
            {!collapsed && <span>Departments</span>}
          </Link>
        )}

        {showLeaveRequests && (
          <Link
            to="/leaves"
            className={`menu-item ${isActive(["/leaves"]) ? "active" : ""}`}
            title={collapsed ? "Leave Requests" : ""}
          >
            <CalendarDays />
            {!collapsed && <span>Leave Requests</span>}
          </Link>
        )}

        {showLeaveApproval && (
          <Link
            to="/leave-approval"
            className={`menu-item ${isActive(["/leave-approval"]) ? "active" : ""}`}
            title={collapsed ? "Leave Approval" : ""}
          >
            <CalendarDays />
            {!collapsed && <span>Leave Approval</span>}
          </Link>
        )}

        {showManagerLeaveApproval && (
          <Link
            to="/manager/leave-approval"
            className={`menu-item ${isActive(["/manager/leave-approval"]) ? "active" : ""}`}
            title={collapsed ? "Department Leave Approval" : ""}
          >
            <CalendarDays />
            {!collapsed && <span>Department Leave Approval</span>}
          </Link>
        )}

        {showMyLeaves && (
          <Link
            to="/my-leaves"
            className={`menu-item ${isActive(["/my-leaves"]) ? "active" : ""}`}
            title={collapsed ? "My Leaves" : ""}
          >
            <CalendarDays />
            {!collapsed && <span>My Leaves</span>}
          </Link>
        )}

        {showPayroll && (
          <Link
            to="/payrolls"
            className={`menu-item ${isActive(["/payrolls"]) ? "active" : ""}`}
            title={collapsed ? "Payroll" : ""}
          >
            <Wallet />
            {!collapsed && <span>Payroll</span>}
          </Link>
        )}

        {showMyPayroll && (
          <Link
            to="/my-payrolls"
            className={`menu-item ${isActive(["/my-payrolls"]) ? "active" : ""}`}
            title={collapsed ? "My Payrolls" : ""}
          >
            <Wallet />
            {!collapsed && <span>My Payrolls</span>}
          </Link>
        )}

        {showPerformance && (
          <Link
            to="/performance"
            className={`menu-item ${isActive(["/performance"]) ? "active" : ""}`}
            title={collapsed ? "Performance" : ""}
          >
            <TrendingUp />
            {!collapsed && <span>Performance</span>}
          </Link>
        )}

        {showMyPerformance && (
          <Link
            to="/my-performance"
            className={`menu-item ${isActive(["/my-performance"]) ? "active" : ""}`}
            title={collapsed ? "My Performance" : ""}
          >
            <TrendingUp />
            {!collapsed && <span>My Performance</span>}
          </Link>
        )}

        {(isAdmin || isHR) && (
          <>
            {!collapsed && (
              <p className="menu-title management-title">MANAGEMENT</p>
            )}

            {isAdmin && (
              <Link
                to="/users"
                className={`menu-item ${isActive(["/users"]) ? "active" : ""}`}
                title={collapsed ? "User Management" : ""}
              >
                <UserCog />
                {!collapsed && <span>User Management</span>}
              </Link>
            )}

            <Link
              to="/reports"
              className={`menu-item ${isActive(["/reports"]) ? "active" : ""}`}
              title={collapsed ? "Reports" : ""}
            >
              <ChartNoAxesColumn />
              {!collapsed && <span>Reports</span>}
            </Link>
          </>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
