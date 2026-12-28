import { useAuth } from "../context/AuthContext";

import AdminLayout from "./AdminLayout";
import HRLayout from "./HRLayout";
import ManagerLayout from "./ManagerLayout";
import EmployeeLayout from "./EmployeeLayout";

function RoleLayout() {
  const { roles } = useAuth();

  if (roles.includes("ADMIN")) return <AdminLayout />;
  if (roles.includes("HR")) return <HRLayout />;
  if (roles.includes("MANAGER")) return <ManagerLayout />;
  if (roles.includes("EMPLOYEE")) return <EmployeeLayout />;

  return null;
}

export default RoleLayout;