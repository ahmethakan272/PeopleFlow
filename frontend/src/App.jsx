
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth
import Login from "./pages/auth/Login";

// Dashboard
import Dashboard from "./pages/dashboard/Dashboard";

// Employees
import AddEmployee from "./pages/employees/AddEmployee";
import EditEmployee from "./pages/employees/EditEmployee";
import EmployeeDetails from "./pages/employees/EmployeeDetails";
import Employees from "./pages/employees/Employees";

// Departments
import AddDepartment from "./pages/departments/AddDepartment";
import DepartmentDetails from "./pages/departments/DepartmentDetails";
import Departments from "./pages/departments/Departments";
import EditDepartment from "./pages/departments/EditDepartment";

// Leaves
import CreateLeaveRequest from "./pages/leaves/CreateLeaveRequest";
import LeaveApproval from "./pages/leaves/LeaveApproval";
import LeaveRequestDetails from "./pages/leaves/LeaveRequestDetails";
import LeaveRequests from "./pages/leaves/LeaveRequests";
import MyLeaveRequests from "./pages/leaves/MyLeaveRequests";

// Payrolls
import CreatePayroll from "./pages/payrolls/CreatePayroll";
import EditPayroll from "./pages/payrolls/EditPayroll";
import MyPayrolls from "./pages/payrolls/MyPayrolls";
import PayrollDetails from "./pages/payrolls/PayrollDetails";
import Payrolls from "./pages/payrolls/Payrolls";

// Performances
import CreateEvaluation from "./pages/performances/CreateEvaluation";
import EditEvaluation from "./pages/performances/EditEvaluation";
import MyPerformance from "./pages/performances/MyPerformance";
import Performance from "./pages/performances/Performance";
import PerformanceDetails from "./pages/performances/PerformanceDetails";

// Users
import CreateUser from "./pages/users/CreateUser";
import EditUser from "./pages/users/EditUser";
import UserDetails from "./pages/users/UserDetails";
import Users from "./pages/users/Users";

// Reports
import EmployeeReports from "./pages/reports/EmployeeReports";
import LeaveReports from "./pages/reports/LeaveReports";
import PayrollReports from "./pages/reports/PayrollReports";
import PerformanceReports from "./pages/reports/PerformanceReports";
import Reports from "./pages/reports/Reports";

// Profile and Settings
import Profile from "./pages/profile/Profile";
import Settings from "./pages/settings/Settings";

// Errors
import Forbidden from "./pages/errors/Forbidden";
import NotFound from "./pages/errors/NotFound";
import ServerError from "./pages/errors/ServerError";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Genel */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* Çalışanlar */}
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/new" element={<AddEmployee />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/employees/:id/edit" element={<EditEmployee />} />

        {/* Departmanlar */}
        <Route path="/departments" element={<Departments />} />
        <Route path="/departments/new" element={<AddDepartment />} />
        <Route path="/departments/:id" element={<DepartmentDetails />} />
        <Route path="/departments/:id/edit" element={<EditDepartment />} />

        {/* İzinler */}
        <Route path="/leaves" element={<LeaveRequests />} />
        <Route path="/leaves/new" element={<CreateLeaveRequest />} />
        <Route path="/leaves/:id" element={<LeaveRequestDetails />} />
        <Route path="/my-leaves" element={<MyLeaveRequests />} />
        <Route path="/leave-approval" element={<LeaveApproval />} />

        {/* Maaşlar */}
        <Route path="/payrolls" element={<Payrolls />} />
        <Route path="/payrolls/new" element={<CreatePayroll />} />
        <Route path="/payrolls/:id" element={<PayrollDetails />} />
        <Route path="/payrolls/:id/edit" element={<EditPayroll />} />
        <Route path="/my-payrolls" element={<MyPayrolls />} />

        {/* Performans */}
        <Route path="/performance" element={<Performance />} />
        <Route path="/performance/new" element={<CreateEvaluation />} />
        <Route path="/performance/:id" element={<PerformanceDetails />} />
        <Route path="/performance/:id/edit" element={<EditEvaluation />} />
        <Route path="/my-performance" element={<MyPerformance />} />

        {/* Kullanıcılar */}
        <Route path="/users" element={<Users />} />
        <Route path="/users/new" element={<CreateUser />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="/users/:id/edit" element={<EditUser />} />

        {/* Raporlar */}
        <Route path="/reports" element={<Reports />} />
        <Route path="/reports/employees" element={<EmployeeReports />} />
        <Route path="/reports/leaves" element={<LeaveReports />} />
        <Route path="/reports/payrolls" element={<PayrollReports />} />
        <Route path="/reports/performance" element={<PerformanceReports />} />

        {/* Hata sayfaları */}
        <Route path="/403" element={<Forbidden />} />
        <Route path="/500" element={<ServerError />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
