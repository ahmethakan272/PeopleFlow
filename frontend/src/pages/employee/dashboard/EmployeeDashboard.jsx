import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  GraduationCap,
  CalendarCheck,
  UserRound,
} from "lucide-react";

import api from "../../../api/axios";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const [employee, setEmployee] = useState(null);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [trainings, setTrainings] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeData = employeeResponse.data;

        setEmployee(employeeData);

        const [
          leaveResponse,
          attendanceResponse,
          trainingResponse,
          holidayResponse,
        ] = await Promise.all([
          api.get("/leave-requests/my"),
          api.get(`/attendances/employee/${employeeData.id}`),
          api.get(`/trainings/employee/${employeeData.id}`),
          api.get("/holidays"),
        ]);

        setLeaveRequests(
          Array.isArray(leaveResponse.data) ? leaveResponse.data : []
        );

        setAttendances(
          Array.isArray(attendanceResponse.data)
            ? attendanceResponse.data
            : []
        );

        setTrainings(
          Array.isArray(trainingResponse.data)
            ? trainingResponse.data
            : []
        );

        setHolidays(
          Array.isArray(holidayResponse.data) ? holidayResponse.data : []
        );
      } catch (err) {
        console.error("Dashboard data error:", err);
        setError("Dashboard data could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  if (loading) {
    return <div className="employee-dashboard">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="employee-dashboard">{error}</div>;
  }

  if (!employee) {
    return <div className="employee-dashboard">Employee information not found.</div>;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const pendingLeaves = leaveRequests.filter(
    (leave) => leave.status === "PENDING"
  ).length;

  const completedTrainings = trainings.filter(
    (training) => training.status === "COMPLETED"
  ).length;

  const attendanceRate =
    attendances.length === 0
      ? 0
      : Math.round(
          (attendances.filter(
            (attendance) =>
              attendance.status === "PRESENT" ||
              attendance.status === "LATE"
          ).length /
            attendances.length) *
            100
        );

  const upcomingHolidays = holidays
    .filter((holiday) => holiday.active && new Date(`${holiday.startDate}T00:00:00`) >= today)
    .sort(
      (a, b) =>
        new Date(a.startDate) - new Date(b.startDate)
    )
    .slice(0, 5);

  const upcomingTrainings = trainings
    .filter(
      (training) =>
        training.status === "PLANNED" &&
        training.startDate &&
        new Date(`${training.startDate}T00:00:00`) >= today
    )
    .sort(
      (a, b) =>
        new Date(a.startDate) - new Date(b.startDate)
    )
    .slice(0, 5);

  const employeeName = `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

  return (
    <div className="employee-dashboard">
      <div className="employee-welcome">
        <div>
          <span className="employee-welcome-label">EMPLOYEE DASHBOARD</span>
          <h1>Welcome back, {employeeName}!</h1>
          <p>Here's an overview of your work and activities.</p>
        </div>

        <div className="employee-profile-summary">
          <div className="employee-avatar">
            <UserRound size={26} />
          </div>
          <div>
            <strong>{employeeName}</strong>
            <span>{employee.positionName || "-"}</span>
            <small>
              {employee.departmentName || "-"} · {employee.employeeNumber || employee.id}
            </small>
          </div>
        </div>
      </div>

      <div className="employee-stat-grid">
        <div className="employee-stat-card">
          <div className="employee-stat-icon blue">
            <CalendarDays size={23} />
          </div>
          <div>
            <span>Total Leave Requests</span>
            <h2>{leaveRequests.length}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <span>Pending Leave Requests</span>
            <h2>{pendingLeaves}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon green">
            <CheckCircle size={23} />
          </div>
          <div>
            <span>Attendance Rate</span>
            <h2>{attendanceRate}%</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon purple">
            <GraduationCap size={23} />
          </div>
          <div>
            <span>Completed Trainings</span>
            <h2>{completedTrainings}</h2>
          </div>
        </div>
      </div>

      <div className="employee-dashboard-content">
        <section className="employee-dashboard-card">
          <div className="employee-section-header">
            <div>
              <h3>Upcoming Holidays</h3>
              <p>Keep track of upcoming days off.</p>
            </div>
            <CalendarCheck size={21} />
          </div>

          <div className="employee-dashboard-list">
            {upcomingHolidays.length > 0 ? (
              upcomingHolidays.map((holiday) => (
                <div className="employee-dashboard-list-item" key={holiday.id}>
                  <div className="employee-list-icon holiday">
                    <CalendarDays size={19} />
                  </div>
                  <div>
                    <strong>{holiday.name}</strong>
                    <span>{formatDate(holiday.startDate)}</span>
                  </div>
                </div>
              ))
            ) : (
              <p>No upcoming holidays.</p>
            )}
          </div>
        </section>

        <section className="employee-dashboard-card">
          <div className="employee-section-header">
            <div>
              <h3>Upcoming Trainings</h3>
              <p>Your scheduled training sessions.</p>
            </div>
            <GraduationCap size={21} />
          </div>

          <div className="employee-dashboard-list">
            {upcomingTrainings.length > 0 ? (
              upcomingTrainings.map((training) => (
                <div className="employee-dashboard-list-item" key={training.id}>
                  <div className="employee-list-icon training">
                    <GraduationCap size={19} />
                  </div>
                  <div>
                    <strong>{training.title}</strong>
                    <span>
                      {formatDate(training.startDate)} · {training.durationHours ?? 0} hours
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p>No upcoming trainings.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
