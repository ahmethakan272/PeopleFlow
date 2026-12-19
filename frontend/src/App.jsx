
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Sayfalar
import AddDepartment from "./pages/AddDepartment";
import AddEmployee from "./pages/AddEmployee";
import CreateEvaluation from "./pages/CreateEvaluation";
import CreateLeaveRequest from "./pages/CreateLeaveRequest";
import CreatePayroll from "./pages/CreatePayroll";
import CreateUser from "./pages/CreateUser";
import Dashboard from "./pages/Dashboard";
import DepartmentDetails from "./pages/DepartmentDetails";
import Departments from "./pages/Departments";
import EditDepartment from "./pages/EditDepartment";
import EditEmployee from "./pages/EditEmployee";
import EditEvaluation from "./pages/EditEvaluation";
import EditPayroll from "./pages/EditPayroll";
import EditUser from "./pages/EditUser";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeReports from "./pages/EmployeeReports";
import Employees from "./pages/Employees";
import Forbidden from "./pages/Forbidden";
import LeaveApproval from "./pages/LeaveApproval";
import LeaveReports from "./pages/LeaveReports";
import LeaveRequestDetails from "./pages/LeaveRequestDetails";
import LeaveRequests from "./pages/LeaveRequests";
import Login from "./pages/Login";
import MyPayrolls from "./pages/MyPayrolls";
import MyPerformance from "./pages/MyPerformance";
import MyLeaveRequests from "./pages/MyLeaveRequests";
import NotFound from "./pages/NotFound";
import PayrollDetails from "./pages/PayrollDetails";
import PayrollReports from "./pages/PayrollReports";
import Payrolls from "./pages/Payrolls";
import Performance from "./pages/Performance";
import PerformanceDetails from "./pages/PerformanceDetails";
import PerformanceReports from "./pages/PerformanceReports";
import Profile from "./pages/Profile";
import Reports from "./pages/Reports";
import ServerError from "./pages/ServerError";
import Settings from "./pages/Settings";
import UserDetails from "./pages/UserDetails";
import Users from "./pages/Users";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Genel */}
        <Route path="/" element={<Login />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Profil: Employee kişisel/iş bilgileri ve User hesap bilgileri */}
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
