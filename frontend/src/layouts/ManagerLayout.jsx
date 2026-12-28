import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Clock,
  ClipboardCheck,
  GraduationCap,
  Rocket,
  Receipt,
  BriefcaseBusiness,
  Laptop,
  CalendarDays,
  Bell,
  Building2,
  Wallet,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import MainContent from "../components/layout/MainContent";
import "./ManagerLayout.css";

const menuItems = [
  { path: "manager/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "manager/my-team", label: "My Team", icon: Users },
  { path: "manager/departments", label: "Departments", icon: Building2 },
  { path: "manager/leave-requests", label: "Leave Requests", icon: ClipboardCheck },
  { path: "manager/attendances", label: "Attendance", icon: Clock },
  { path: "manager/performances", label: "Performance", icon: ClipboardCheck },
  { path: "manager/trainings", label: "Training", icon: GraduationCap },
  { path: "manager/onboarding-tasks", label: "Onboarding", icon: Rocket },
  { path: "manager/expense-claims", label: "Expenses", icon: Receipt },
  { path: "manager/recruitments", label: "Recruitment", icon: BriefcaseBusiness },
  { path: "manager/assets", label: "Assets", icon: Laptop },
  { path: "manager/holidays", label: "Holidays", icon: CalendarDays },
  { path: "manager/my-payrolls", label: "My Payroll", icon: Wallet },
];

function ManagerLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="MANAGER" menuItems={menuItems} />

      <div className="app-main">
        <Topbar />

        <MainContent>
          <Outlet />
        </MainContent>
      </div>
    </div>
  );
}

export default ManagerLayout;