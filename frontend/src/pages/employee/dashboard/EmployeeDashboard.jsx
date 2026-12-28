import { useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  GraduationCap,
  CalendarCheck,
  ClipboardList,
  ArrowRight,
  UserRound,
} from "lucide-react";

import { getEmployeeDashboardData } from "./employeeDashboardData";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const [dashboard] = useState(getEmployeeDashboardData);

  const { stats } = dashboard;

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="employee-dashboard">
      <div className="employee-welcome">
        <div>
          <span className="employee-welcome-label">EMPLOYEE DASHBOARD</span>
          <h1>Welcome back, {dashboard.employeeName}!</h1>
          <p>Here's an overview of your work and activities.</p>
        </div>

        <div className="employee-profile-summary">
          <div className="employee-avatar">
            <UserRound size={26} />
          </div>
          <div>
            <strong>{dashboard.employeeName}</strong>
            <span>{dashboard.position}</span>
            <small>{dashboard.department} · {dashboard.employeeId}</small>
          </div>
        </div>
      </div>

      <div className="employee-stat-grid">
        <div className="employee-stat-card">
          <div className="employee-stat-icon blue">
            <CalendarDays size={23} />
          </div>
          <div>
            <span>Leave Balance</span>
            <h2>{stats.leaveBalance} Days</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <span>Pending Leave Requests</span>
            <h2>{stats.pendingLeaves}</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon green">
            <CheckCircle size={23} />
          </div>
          <div>
            <span>Attendance Rate</span>
            <h2>{stats.attendanceRate}%</h2>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon purple">
            <GraduationCap size={23} />
          </div>
          <div>
            <span>Completed Trainings</span>
            <h2>{stats.completedTrainings}</h2>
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
            {dashboard.upcomingHolidays.map((holiday) => (
              <div className="employee-dashboard-list-item" key={holiday.id}>
                <div className="employee-list-icon holiday">
                  <CalendarDays size={19} />
                </div>
                <div>
                  <strong>{holiday.name}</strong>
                  <span>{formatDate(holiday.date)}</span>
                </div>
              </div>
            ))}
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
            {dashboard.upcomingTrainings.map((training) => (
              <div className="employee-dashboard-list-item" key={training.id}>
                <div className="employee-list-icon training">
                  <GraduationCap size={19} />
                </div>
                <div>
                  <strong>{training.title}</strong>
                  <span>
                    {formatDate(training.date)} · {training.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="employee-dashboard-card employee-activity-card">
          <div className="employee-section-header">
            <div>
              <h3>Recent Activities</h3>
              <p>Your latest activities in PeopleFlow.</p>
            </div>
            <ClipboardList size={21} />
          </div>

          <div className="employee-dashboard-list">
            {dashboard.recentActivities.map((activity) => (
              <div className="employee-dashboard-list-item" key={activity.id}>
                <div className="employee-list-icon activity">
                  <CheckCircle size={19} />
                </div>
                <div className="employee-activity-info">
                  <strong>{activity.title}</strong>
                  <span>{formatDate(activity.date)}</span>
                </div>
                <span
                  className={`employee-activity-status ${
                    activity.status === "Pending" ? "pending" : "completed"
                  }`}
                >
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default EmployeeDashboard;