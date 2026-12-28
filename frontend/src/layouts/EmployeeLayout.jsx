import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  ClipboardCheck,
  GraduationCap,
  Rocket,
  CalendarDays,
  Clock,
  Receipt,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import MainContent from "../components/layout/MainContent";
import "./EmployeeLayout.css";

const menuItems = [
  { path: "employee/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "employee/my-leave-requests", label: "My Leave Requests", icon: ClipboardCheck },
  { path: "employee/my-payrolls", label: "My Payroll", icon: Wallet },
  { path: "employee/my-performances", label: "My Performance", icon: ClipboardCheck },
  { path: "employee/my-trainings", label: "My Training", icon: GraduationCap },
  { path: "employee/my-onboarding", label: "Onboarding Tasks", icon: Rocket },
  { path: "employee/holidays", label: "Holidays", icon: CalendarDays },
  { path: "employee/attendances", label: "Attendance", icon: Clock },
  { path: "employee/submit-expense", label: "Submit Expense", icon: Receipt },
];

function EmployeeLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="EMPLOYEE" menuItems={menuItems} />

      <div className="app-main">
        <Topbar />

        <MainContent>
          <Outlet />
        </MainContent>
      </div>
    </div>
  );
}

export default EmployeeLayout;