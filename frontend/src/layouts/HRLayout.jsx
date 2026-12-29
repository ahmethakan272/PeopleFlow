
import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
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
  Bell,
   UserCog,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import MainContent from "../components/layout/MainContent";
import "./HRLayout.css";

const menuItems = [
  { path: "hr/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "hr/notifications", label: "Notifications", icon: Bell },
  { path: "hr/employees", label: "Employees", icon: Users },
  { path: "hr/departments", label: "Departments", icon: Building2 },
  { path: "hr/positions", label: "Positions", icon: BriefcaseBusiness },
  { path: "hr/recruitments", label: "Recruitment", icon: BriefcaseBusiness },
  { path: "hr/leave-requests", label: "Leave Requests", icon: CalendarDays },
  { path: "hr/payrolls", label: "Payroll", icon: Wallet },
  { path: "hr/attendances", label: "Attendance", icon: Clock },
  { path: "hr/performances", label: "Performance", icon: ChartNoAxesCombined },
  { path: "hr/assets", label: "Assets", icon: Laptop },
  { path: "hr/expense-claims", label: "Expenses", icon: Receipt },
  { path: "hr/onboarding-tasks", label: "Onboarding", icon: Rocket },
  { path: "hr/trainings", label: "Training", icon: GraduationCap },
  { path: "hr/holidays", label: "Holidays", icon: CalendarDays },
  { path: "hr/users", label: "User Management", icon: UserCog },
];

function HRLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="HR" menuItems={menuItems} />

      <div className="app-main">
        <Topbar />

        <MainContent>
          <Outlet />
        </MainContent>
      </div>
    </div>
  );
}

export default HRLayout;
