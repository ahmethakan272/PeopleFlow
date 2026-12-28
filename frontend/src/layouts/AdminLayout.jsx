
import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCog,
  Building2,
  BriefcaseBusiness,
  Wallet,
  Clock,
  ChartNoAxesCombined,
  Laptop,
  Receipt,
  Rocket,
  GraduationCap,
  CalendarDays,
  ClipboardCheck,
  Bell,
  Network,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import MainContent from "../components/layout/MainContent";
import "./AdminLayout.css";

const menuItems = [
  { path: "admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "admin/employees", label: "Employees", icon: Users },
  { path: "admin/users", label: "User Management", icon: UserCog },
  { path: "admin/departments", label: "Departments", icon: Building2 },
  { path: "admin/positions", label: "Positions", icon: Network },
  { path: "admin/recruitments", label: "Recruitment", icon: BriefcaseBusiness },
  { path: "admin/leave-requests", label: "Leave Management", icon: ClipboardCheck },
  { path: "admin/payrolls", label: "Payroll", icon: Wallet },
  { path: "admin/attendances", label: "Attendance", icon: Clock },
  { path: "admin/performances", label: "Performance", icon: ChartNoAxesCombined },
  { path: "admin/assets", label: "Assets", icon: Laptop },
  { path: "admin/expense-claims", label: "Expenses", icon: Receipt },
  { path: "admin/onboarding-tasks", label: "Onboarding", icon: Rocket },
  { path: "admin/trainings", label: "Training", icon: GraduationCap },
  { path: "admin/holidays", label: "Holidays", icon: CalendarDays },
  { path: "admin/notifications", label: "Notifications", icon: Bell },
];

function AdminLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="ADMIN" menuItems={menuItems} />

      <div className="app-main">
        <Topbar />

        <MainContent>
          <Outlet />
        </MainContent>
      </div>
    </div>
  );
}

export default AdminLayout;
