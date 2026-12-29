import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleLayout from "./layouts/RoleLayout";

import ManagerCreateLeave from "./pages/manager/leave-requests/CreateLeave";

import Forbidden from "./pages/errors/Forbidden";
import NotFound from "./pages/errors/NotFound";
import ServerError from "./pages/errors/ServerError";

import AdminDashboard from "./pages/admin/dashboard/Dashboard";
import Employees from "./pages/admin/employees/Employees";
import CreateEmployee from "./pages/admin/employees/CreateEmployee";
import EditEmployee from "./pages/admin/employees/EditEmployee";
import EmployeeDetails from "./pages/admin/employees/EmployeeDetails";

import UserManagement from "./pages/admin/users/UserManagement";
import Departments from "./pages/admin/departments/Departments";
import Recruitments from "./pages/admin/recruitments/Recruitments";
import Positions from "./pages/admin/positions/Positions";
import LeaveManagement from "./pages/admin/leaves/LeaveManagement";
import Payrolls from "./pages/admin/payrolls/Payrolls";
import Attendances from "./pages/admin/attendances/Attendances";
import Performances from "./pages/admin/performances/Performances";
import Assets from "./pages/admin/assets/Assets";
import ExpenseClaims from "./pages/admin/expense-claims/ExpenseClaims";
import OnboardingTasks from "./pages/admin/onboarding/OnboardingTasks";
import Trainings from "./pages/admin/trainings/Trainings";
import Holidays from "./pages/admin/holidays/Holidays";
import Notifications from "./pages/admin/notifications/Notifications";

import CreateUser from "./pages/admin/users/CreateUser";
import EditUser from "./pages/admin/users/EditUser";
import UserDetails from "./pages/admin/users/UserDetails";

import CreateDepartment from "./pages/admin/departments/CreateDepartment";
import EditDepartment from "./pages/admin/departments/EditDepartment";
import DepartmentDetails from "./pages/admin/departments/DepartmentDetails";

import CreatePosition from "./pages/admin/positions/CreatePosition";
import EditPosition from "./pages/admin/positions/EditPosition";
import PositionDetails from "./pages/admin/positions/PositionDetails";

import CreateRecruitment from "./pages/admin/recruitments/CreateRecruitment";
import EditRecruitment from "./pages/admin/recruitments/EditRecruitment";
import RecruitmentDetails from "./pages/admin/recruitments/RecruitmentDetails";

import CreateLeave from "./pages/admin/leaves/CreateLeave";
import EditLeave from "./pages/admin/leaves/EditLeave";
import LeaveDetails from "./pages/admin/leaves/LeaveDetails";

import CreatePayroll from "./pages/admin/payrolls/CreatePayroll";
import EditPayroll from "./pages/admin/payrolls/EditPayroll";
import PayrollDetails from "./pages/admin/payrolls/PayrollDetails";

import CreateAttendance from "./pages/admin/attendances/CreateAttendance";
import EditAttendance from "./pages/admin/attendances/EditAttendance";
import AttendanceDetails from "./pages/admin/attendances/AttendanceDetails";

import CreatePerformance from "./pages/admin/performances/CreatePerformance";
import EditPerformance from "./pages/admin/performances/EditPerformance";
import PerformanceDetails from "./pages/admin/performances/PerformanceDetails";

import CreateAsset from "./pages/admin/assets/CreateAsset";
import EditAsset from "./pages/admin/assets/EditAsset";
import AssetDetails from "./pages/admin/assets/AssetDetails";

import CreateExpenseClaim from "./pages/admin/expense-claims/CreateExpenseClaim";
import EditExpenseClaim from "./pages/admin/expense-claims/EditExpenseClaim";
import ExpenseClaimDetails from "./pages/admin/expense-claims/ExpenseClaimDetails";

import CreateOnboardingTask from "./pages/admin/onboarding/CreateOnboardingTask";
import EditOnboardingTask from "./pages/admin/onboarding/EditOnboardingTask";
import OnboardingTaskDetails from "./pages/admin/onboarding/OnboardingTaskDetails";

import CreateTraining from "./pages/admin/trainings/CreateTraining";
import EditTraining from "./pages/admin/trainings/EditTraining";
import TrainingDetails from "./pages/admin/trainings/TrainingDetails";

import CreateHoliday from "./pages/admin/holidays/CreateHoliday";
import EditHoliday from "./pages/admin/holidays/EditHoliday";
import HolidayDetails from "./pages/admin/holidays/HolidayDetails";

import CreateNotification from "./pages/admin/notifications/CreateNotification";
import EditNotification from "./pages/admin/notifications/EditNotification";
import NotificationDetails from "./pages/admin/notifications/NotificationDetails";

import HRUsers from "./pages/hr/users/UserManagement";
import HRCreateUser from "./pages/hr/users/CreateUser";
import HREditUser from "./pages/hr/users/EditUser";
import HRUserDetails from "./pages/hr/users/UserDetails";

import HRPositions from "./pages/hr/positions/Positions";
import HRCreatePosition from "./pages/hr/positions/CreatePosition";
import HREditPosition from "./pages/hr/positions/EditPosition";
import HRPositionDetails from "./pages/hr/positions/PositionDetails";

import HRDashboard from "./pages/hr/dashboard/HRDashboard";
import HREmployees from "./pages/hr/employees/Employees";
import HRCreateEmployee from "./pages/hr/employees/CreateEmployee";
import HREditEmployee from "./pages/hr/employees/EditEmployee";
import HREmployeeDetails from "./pages/hr/employees/EmployeeDetails";

import HRLeaveManagement from "./pages/hr/leaves/LeaveManagement";
import HRCreateLeave from "./pages/hr/leaves/CreateLeave";
import HREditLeave from "./pages/hr/leaves/EditLeave";
import HRLeaveDetails from "./pages/hr/leaves/LeaveDetails";

import HRDepartments from "./pages/hr/departments/Departments";
import HRCreateDepartment from "./pages/hr/departments/CreateDepartment";
import HREditDepartment from "./pages/hr/departments/EditDepartment";
import HRDepartmentDetails from "./pages/hr/departments/DepartmentDetails";

import HRNotifications from "./pages/hr/notifications/Notifications";
import HRCreateNotification from "./pages/hr/notifications/CreateNotification";
import HREditNotification from "./pages/hr/notifications/EditNotification";
import HRNotificationDetails from "./pages/hr/notifications/NotificationDetails";

import HRRecruitments from "./pages/hr/recruitments/Recruitments";
import HRCreateRecruitment from "./pages/hr/recruitments/CreateRecruitment";
import HREditRecruitment from "./pages/hr/recruitments/EditRecruitment";
import HRRecruitmentDetails from "./pages/hr/recruitments/RecruitmentDetails";

import HRPayrolls from "./pages/hr/payrolls/Payrolls";
import HRCreatePayroll from "./pages/hr/payrolls/CreatePayroll";
import HREditPayroll from "./pages/hr/payrolls/EditPayroll";
import HRPayrollDetails from "./pages/hr/payrolls/PayrollDetails";

import HRAttendances from "./pages/hr/attendances/Attendances";
import HRCreateAttendance from "./pages/hr/attendances/CreateAttendance";
import HREditAttendance from "./pages/hr/attendances/EditAttendance";
import HRAttendanceDetails from "./pages/hr/attendances/AttendanceDetails";

import HRPerformances from "./pages/hr/performances/Performances";
import HRCreatePerformance from "./pages/hr/performances/CreatePerformance";
import HREditPerformance from "./pages/hr/performances/EditPerformance";
import HRPerformanceDetails from "./pages/hr/performances/PerformanceDetails";

import HRAssets from "./pages/hr/assets/Assets";
import HRCreateAsset from "./pages/hr/assets/CreateAsset";
import HREditAsset from "./pages/hr/assets/EditAsset";
import HRAssetDetails from "./pages/hr/assets/AssetDetails";

import HRExpenseClaims from "./pages/hr/expense-claims/ExpenseClaims";
import HRCreateExpenseClaim from "./pages/hr/expense-claims/CreateExpenseClaim";
import HREditExpenseClaim from "./pages/hr/expense-claims/EditExpenseClaim";
import HRExpenseClaimDetails from "./pages/hr/expense-claims/ExpenseClaimDetails";

import HROnboardingTasks from "./pages/hr/onboarding/OnboardingTasks";
import HRCreateOnboardingTask from "./pages/hr/onboarding/CreateOnboardingTask";
import HREditOnboardingTask from "./pages/hr/onboarding/EditOnboardingTask";
import HROnboardingTaskDetails from "./pages/hr/onboarding/OnboardingTaskDetails";

import HRTrainings from "./pages/hr/trainings/Trainings";
import HRCreateTraining from "./pages/hr/trainings/CreateTraining";
import HREditTraining from "./pages/hr/trainings/EditTraining";
import HRTrainingDetails from "./pages/hr/trainings/TrainingDetails";

import HRHolidays from "./pages/hr/holidays/Holidays";
import HRCreateHoliday from "./pages/hr/holidays/CreateHoliday";
import HREditHoliday from "./pages/hr/holidays/EditHoliday";
import HRHolidayDetails from "./pages/hr/holidays/HolidayDetails";

// Manager imports
import MyTeam from "./pages/manager/my-team/MyTeam";
import TeamMemberDetails from "./pages/manager/my-team/TeamMemberDetails";
import ManagerDashboard from "./pages/manager/dashboard/ManagerDashboard";

import LeaveRequests from "./pages/manager/leave-requests/LeaveRequests";
import LeaveRequestDetails from "./pages/manager/leave-requests/LeaveRequestDetails";

import ManagerAttendance from "./pages/manager/attendances/Attendance";
import ManagerAttendanceDetails from "./pages/manager/attendances/AttendanceDetails";

import ManagerPerformance from "./pages/manager/performances/Performance";
import ManagerPerformanceDetails from "./pages/manager/performances/PerformanceDetails";
import CreateEvaluation from "./pages/manager/performances/CreateEvaluation";

import ManagerTrainings from "./pages/manager/trainings/Trainings";
import ManagerTrainingDetails from "./pages/manager/trainings/TrainingDetails";

import ManagerOnboardingTasks from "./pages/manager/onboarding-tasks/OnboardingTasks";
import ManagerOnboardingTaskDetails from "./pages/manager/onboarding-tasks/OnboardingTaskDetails";




import ManagerAssets from "./pages/manager/assets/Assets";
import ManagerAssetDetails from "./pages/manager/assets/AssetDetails";
import ManagerHolidays from "./pages/manager/holidays/Holidays";
import ManagerHolidayDetails from "./pages/manager/holidays/HolidayDetails";
import ManagerMyPayrolls from "./pages/manager/my-payrolls/MyPayrolls";
import ManagerPayrollDetails from "./pages/manager/my-payrolls/PayrollDetails";
import EmployeeDashboard from "./pages/employee/dashboard/EmployeeDashboard";

import MyLeaveRequests from "./pages/employee/my-leave-requests/MyLeaveRequests";
import CreateEmployeeLeaveRequest from "./pages/employee/my-leave-requests/CreateLeaveRequest";
import EmployeeLeaveRequestDetails from "./pages/employee/my-leave-requests/LeaveRequestDetails";
import MyPayrolls from "./pages/employee/my-payrolls/MyPayrolls";
import EmployeePayrollDetails from "./pages/employee/my-payrolls/PayrollDetails";
import MyPerformance from "./pages/employee/my-performances/MyPerformance";
import EmployeePerformanceDetails from "./pages/employee/my-performances/PerformanceDetails";
import MyTrainings from "./pages/employee/my-trainings/MyTrainings";
import EmployeeTrainingDetails from "./pages/employee/my-trainings/TrainingDetails";

import MyOnboarding from "./pages/employee/my-onboarding/MyOnboarding";
import EmployeeOnboardingDetails from "./pages/employee/my-onboarding/OnboardingDetails";
import EmployeeHolidays from "./pages/employee/holidays/Holidays";
import EmployeeHolidayDetails from "./pages/employee/holidays/HolidayDetails";
import EmployeeAttendances from "./pages/employee/attendances/Attendances";
import EmployeeAttendanceDetails from "./pages/employee/attendances/AttendanceDetails";
import SubmitExpense from "./pages/employee/submit-expense/SubmitExpense";
import MyExpenses from "./pages/employee/submit-expense/MyExpenses";
import ExpenseDetails from "./pages/employee/submit-expense/ExpenseDetails";

import Profile from "./pages/common/profile/Profile";
import CommonNotifications from "./pages/common/notifications/Notifications";
import EditProfile from "./pages/common/profile/EditProfile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route path="profile" element={<Profile />} />
      <Route path="profile/edit" element={<EditProfile />} />
      <Route path="notifications" element={<CommonNotifications />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleLayout />}>

          {/* ADMIN */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="admin/dashboard" element={<AdminDashboard />} />

            <Route path="admin/employees" element={<Employees />} />
            <Route path="admin/employees/create" element={<CreateEmployee />} />
            <Route path="admin/employees/:id/edit" element={<EditEmployee />} />
            <Route path="admin/employees/:id" element={<EmployeeDetails />} />

            <Route path="admin/users" element={<UserManagement />} />
            <Route path="admin/users/create" element={<CreateUser />} />
            <Route path="admin/users/:id/edit" element={<EditUser />} />
            <Route path="admin/users/:id" element={<UserDetails />} />

            <Route path="admin/departments" element={<Departments />} />
            <Route path="admin/departments/create" element={<CreateDepartment />} />
            <Route path="admin/departments/:id/edit" element={<EditDepartment />} />
            <Route path="admin/departments/:id" element={<DepartmentDetails />} />

            <Route path="admin/recruitments" element={<Recruitments />} />
            <Route path="admin/recruitments/create" element={<CreateRecruitment />} />
            <Route path="admin/recruitments/:id/edit" element={<EditRecruitment />} />
            <Route path="admin/recruitments/:id" element={<RecruitmentDetails />} />

            <Route path="admin/positions" element={<Positions />} />
            <Route path="admin/positions/create" element={<CreatePosition />} />
            <Route path="admin/positions/:id/edit" element={<EditPosition />} />
            <Route path="admin/positions/:id" element={<PositionDetails />} />

            <Route path="admin/leave-requests" element={<LeaveManagement />} />
            <Route path="admin/leave-requests/create" element={<CreateLeave />} />
            <Route path="admin/leave-requests/:id/edit" element={<EditLeave />} />
            <Route path="admin/leave-requests/:id" element={<LeaveDetails />} />

            <Route path="admin/payrolls" element={<Payrolls />} />
            <Route path="admin/payrolls/create" element={<CreatePayroll />} />
            <Route path="admin/payrolls/:id/edit" element={<EditPayroll />} />
            <Route path="admin/payrolls/:id" element={<PayrollDetails />} />

            <Route path="admin/attendances" element={<Attendances />} />
            <Route path="admin/attendances/create" element={<CreateAttendance />} />
            <Route path="admin/attendances/:id/edit" element={<EditAttendance />} />
            <Route path="admin/attendances/:id" element={<AttendanceDetails />} />

            <Route path="admin/performances" element={<Performances />} />
            <Route path="admin/performances/create" element={<CreatePerformance />} />
            <Route path="admin/performances/:id/edit" element={<EditPerformance />} />
            <Route path="admin/performances/:id" element={<PerformanceDetails />} />

            <Route path="admin/assets" element={<Assets />} />
            <Route path="admin/assets/create" element={<CreateAsset />} />
            <Route path="admin/assets/:id/edit" element={<EditAsset />} />
            <Route path="admin/assets/:id" element={<AssetDetails />} />

            <Route path="admin/expense-claims" element={<ExpenseClaims />} />
            <Route path="admin/expense-claims/create" element={<CreateExpenseClaim />} />
            <Route path="admin/expense-claims/:id/edit" element={<EditExpenseClaim />} />
            <Route path="admin/expense-claims/:id" element={<ExpenseClaimDetails />} />

            <Route path="admin/onboarding-tasks" element={<OnboardingTasks />} />
            <Route path="admin/onboarding-tasks/create" element={<CreateOnboardingTask />} />
            <Route path="admin/onboarding-tasks/:id/edit" element={<EditOnboardingTask />} />
            <Route path="admin/onboarding-tasks/:id" element={<OnboardingTaskDetails />} />

            <Route path="admin/trainings" element={<Trainings />} />
            <Route path="admin/trainings/create" element={<CreateTraining />} />
            <Route path="admin/trainings/:id/edit" element={<EditTraining />} />
            <Route path="admin/trainings/:id" element={<TrainingDetails />} />

            <Route path="admin/holidays" element={<Holidays />} />
            <Route path="admin/holidays/create" element={<CreateHoliday />} />
            <Route path="admin/holidays/:id/edit" element={<EditHoliday />} />
            <Route path="admin/holidays/:id" element={<HolidayDetails />} />

            <Route path="admin/notifications" element={<Notifications />} />
            <Route path="admin/notifications/create" element={<CreateNotification />} />
            <Route path="admin/notifications/:id/edit" element={<EditNotification />} />
            <Route path="admin/notifications/:id" element={<NotificationDetails />} />
          </Route>

          {/* HR */}
          <Route element={<ProtectedRoute allowedRoles={["HR"]} />}>
            <Route path="hr/dashboard" element={<HRDashboard />} />

            <Route path="hr/employees" element={<HREmployees />} />
            <Route path="hr/employees/create" element={<HRCreateEmployee />} />
            <Route path="hr/employees/:id/edit" element={<HREditEmployee />} />
            <Route path="hr/employees/:id" element={<HREmployeeDetails />} />

            <Route path="hr/departments" element={<HRDepartments />} />
            <Route path="hr/departments/create" element={<HRCreateDepartment />} />
            <Route path="hr/departments/:id/edit" element={<HREditDepartment />} />
            <Route path="hr/departments/:id" element={<HRDepartmentDetails />} />

            <Route path="hr/recruitments" element={<HRRecruitments />} />
            <Route path="hr/recruitments/create" element={<HRCreateRecruitment />} />
            <Route path="hr/recruitments/:id/edit" element={<HREditRecruitment />} />
            <Route path="hr/recruitments/:id" element={<HRRecruitmentDetails />} />

            <Route path="hr/payrolls" element={<HRPayrolls />} />
            <Route path="hr/payrolls/create" element={<HRCreatePayroll />} />
            <Route path="hr/payrolls/:id/edit" element={<HREditPayroll />} />
            <Route path="hr/payrolls/:id" element={<HRPayrollDetails />} />

            <Route path="hr/attendances" element={<HRAttendances />} />
            <Route path="hr/attendances/create" element={<HRCreateAttendance />} />
            <Route path="hr/attendances/:id/edit" element={<HREditAttendance />} />
            <Route path="hr/attendances/:id" element={<HRAttendanceDetails />} />

            <Route path="hr/performances" element={<HRPerformances />} />
            <Route path="hr/performances/create" element={<HRCreatePerformance />} />
            <Route path="hr/performances/:id/edit" element={<HREditPerformance />} />
            <Route path="hr/performances/:id" element={<HRPerformanceDetails />} />

            <Route path="hr/assets" element={<HRAssets />} />
            <Route path="hr/assets/create" element={<HRCreateAsset />} />
            <Route path="hr/assets/:id/edit" element={<HREditAsset />} />
            <Route path="hr/assets/:id" element={<HRAssetDetails />} />

            <Route path="hr/expense-claims" element={<HRExpenseClaims />} />
            <Route path="hr/expense-claims/create" element={<HRCreateExpenseClaim />} />
            <Route path="hr/expense-claims/:id/edit" element={<HREditExpenseClaim />} />
            <Route path="hr/expense-claims/:id" element={<HRExpenseClaimDetails />} />

            <Route path="hr/onboarding-tasks" element={<HROnboardingTasks />} />
            <Route path="hr/onboarding-tasks/create" element={<HRCreateOnboardingTask />} />
            <Route path="hr/onboarding-tasks/:id/edit" element={<HREditOnboardingTask />} />
            <Route path="hr/onboarding-tasks/:id" element={<HROnboardingTaskDetails />} />

            <Route path="hr/trainings" element={<HRTrainings />} />
            <Route path="hr/trainings/create" element={<HRCreateTraining />} />
            <Route path="hr/trainings/:id/edit" element={<HREditTraining />} />
            <Route path="hr/trainings/:id" element={<HRTrainingDetails />} />

            <Route path="hr/holidays" element={<HRHolidays />} />
            <Route path="hr/holidays/create" element={<HRCreateHoliday />} />
            <Route path="hr/holidays/:id/edit" element={<HREditHoliday />} />
            <Route path="hr/holidays/:id" element={<HRHolidayDetails />} />

            <Route path="hr/notifications" element={<HRNotifications />} />
            <Route path="hr/notifications/create" element={<HRCreateNotification />} />
            <Route path="hr/notifications/:id/edit" element={<HREditNotification />} />
            <Route path="hr/notifications/:id" element={<HRNotificationDetails />} />

            <Route path="hr/leave-requests" element={<HRLeaveManagement />} />
            <Route path="hr/leave-requests/create" element={<HRCreateLeave />} />
            <Route path="hr/leave-requests/:id/edit" element={<HREditLeave />} />
            <Route path="hr/leave-requests/:id" element={<HRLeaveDetails />} />

            <Route path="hr/positions" element={<HRPositions />} />
            <Route path="hr/positions/create" element={<HRCreatePosition />} />
            <Route path="hr/positions/:id/edit" element={<HREditPosition />} />
            <Route path="hr/positions/:id" element={<HRPositionDetails />} />

            <Route path="hr/users" element={<HRUsers />} />
            <Route path="hr/users/create" element={<HRCreateUser />} />
            <Route path="hr/users/:id/edit" element={<HREditUser />} />
            <Route path="hr/users/:id" element={<HRUserDetails />} />
          </Route>

          {/* MANAGER */}
          <Route element={<ProtectedRoute allowedRoles={["MANAGER"]} />}>
            <Route path="manager/dashboard" element={<ManagerDashboard />} />

            <Route path="manager/leave-requests" element={<LeaveRequests />} />
            <Route
              path="manager/leave-requests/create"
              element={<ManagerCreateLeave />}
            />
            <Route
              path="manager/leave-requests/:id"
              element={<LeaveRequestDetails />}
            />

            <Route path="manager/my-team" element={<MyTeam />} />
            <Route path="manager/my-team/:id" element={<TeamMemberDetails />} />

            <Route path="manager/leave-requests" element={<LeaveRequests />} />
            <Route path="manager/leave-requests/:id" element={<LeaveRequestDetails />} />

            <Route path="manager/attendances" element={<ManagerAttendance />} />
            <Route path="manager/attendances/:id" element={<ManagerAttendanceDetails />} />

            <Route path="manager/performances" element={<ManagerPerformance />} />
            <Route path="manager/performances/create" element={<CreateEvaluation />} />
            <Route path="manager/performances/:id" element={<ManagerPerformanceDetails />} />

            <Route path="manager/trainings" element={<ManagerTrainings />} />
            <Route path="manager/trainings/:id" element={<ManagerTrainingDetails />} />

            <Route path="manager/onboarding-tasks" element={<ManagerOnboardingTasks />} />
            <Route path="manager/onboarding-tasks/:id" element={<ManagerOnboardingTaskDetails />} />


            <Route path="manager/assets" element={<ManagerAssets />} />
            <Route path="manager/assets/:id" element={<ManagerAssetDetails />} />

            <Route path="manager/holidays" element={<ManagerHolidays />} />
            <Route path="manager/holidays/:id" element={<ManagerHolidayDetails />} />

            <Route path="manager/my-payrolls" element={<ManagerMyPayrolls />} />
            <Route path="manager/my-payrolls/:id" element={<ManagerPayrollDetails />} />

          </Route>

          {/* EMPLOYEE */}
          <Route element={<ProtectedRoute allowedRoles={["EMPLOYEE"]} />}>
            <Route path="employee/dashboard" element={<EmployeeDashboard />} />

            <Route path="employee/my-leave-requests" element={<MyLeaveRequests />} />
            <Route path="employee/my-leave-requests/create" element={<CreateEmployeeLeaveRequest />} />
            <Route path="employee/my-leave-requests/:id" element={<EmployeeLeaveRequestDetails />} />

            <Route path="employee/my-payrolls" element={<MyPayrolls />} />
            <Route path="employee/my-payrolls/:id" element={<EmployeePayrollDetails />} />

            <Route path="employee/my-performances" element={<MyPerformance />} />
            <Route path="employee/my-performances/:id" element={<EmployeePerformanceDetails />} />

            <Route path="employee/my-trainings" element={<MyTrainings />} />
            <Route path="employee/my-trainings/:id" element={<EmployeeTrainingDetails />} />

            <Route path="employee/my-onboarding" element={<MyOnboarding />} />
            <Route path="employee/my-onboarding/:id" element={<EmployeeOnboardingDetails />} />

            <Route path="employee/holidays" element={<EmployeeHolidays />} />
            <Route path="employee/holidays/:id" element={<EmployeeHolidayDetails />} />

            <Route path="employee/attendances" element={<EmployeeAttendances />} />
            <Route path="employee/attendances/:id" element={<EmployeeAttendanceDetails />} />

            <Route path="employee/submit-expense" element={<MyExpenses />} />
            <Route path="employee/submit-expense/create" element={<SubmitExpense />} />
            <Route path="employee/submit-expense/:id" element={<ExpenseDetails />} />
          </Route>


        </Route>
      </Route>

      <Route path="/403" element={<Forbidden />} />
      <Route path="/500" element={<ServerError />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
