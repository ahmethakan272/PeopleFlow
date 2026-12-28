
import {
  Users,
  CalendarClock,
  UserCheck,
  TrendingUp,
  Receipt,
  GraduationCap,
  CalendarDays,
  Activity,
  Clock,
  MapPin,
} from "lucide-react";

import { managerDashboardData } from "./managerDashboardData";
import "./ManagerDashboard.css";

function ManagerDashboard() {
  const { stats, upcomingTrainings, upcomingHolidays, recentActivities } =
    managerDashboardData;

  const statCards = [
    {
      title: "My Team",
      value: stats.totalTeamMembers,
      icon: Users,
      color: "blue",
      description: "Total team members",
    },
    {
      title: "Pending Leaves",
      value: stats.pendingLeaves,
      icon: CalendarClock,
      color: "orange",
      description: "Waiting for approval",
    },
    {
      title: "Present Today",
      value: stats.presentToday,
      icon: UserCheck,
      color: "green",
      description: `${stats.absentToday} employees absent`,
    },
    {
      title: "Average Performance",
      value: `${stats.averagePerformance}%`,
      icon: TrendingUp,
      color: "purple",
      description: "Team performance score",
    },
    {
      title: "Pending Expenses",
      value: stats.pendingExpenses,
      icon: Receipt,
      color: "red",
      description: "Expense claims awaiting review",
    },
  ];

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const activityIcons = {
    leave: CalendarClock,
    performance: TrendingUp,
    expense: Receipt,
    training: GraduationCap,
  };

  return (
    <div className="manager-dashboard">
      <div className="manager-dashboard-header">
        <div>
          <h1>Manager Dashboard</h1>
          <p>Welcome back! Here's an overview of your team.</p>
        </div>
        <div className="manager-dashboard-date">
          <CalendarDays size={17} />
          <span>
            {new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      <div className="manager-dashboard-stats">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="manager-dashboard-stat-card" key={card.title}>
              <div className={`manager-dashboard-stat-icon ${card.color}`}>
                <Icon size={22} />
              </div>
              <div className="manager-dashboard-stat-info">
                <span>{card.title}</span>
                <h2>{card.value}</h2>
                <p>{card.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="manager-dashboard-main-grid">
        <section className="manager-dashboard-panel">
          <div className="manager-dashboard-panel-header">
            <div>
              <GraduationCap size={20} />
              <h2>Upcoming Trainings</h2>
            </div>
            <span>{upcomingTrainings.length} upcoming</span>
          </div>

          <div className="manager-dashboard-training-list">
            {upcomingTrainings.map((training) => (
              <div className="manager-dashboard-training-item" key={training.id}>
                <div className="manager-dashboard-training-icon">
                  <GraduationCap size={20} />
                </div>
                <div className="manager-dashboard-training-info">
                  <h3>{training.title}</h3>
                  <div>
                    <span>
                      <CalendarDays size={14} />
                      {formatDate(training.date)}
                    </span>
                    <span>
                      <Clock size={14} />
                      {training.time}
                    </span>
                    <span>
                      <MapPin size={14} />
                      {training.location}
                    </span>
                  </div>
                </div>
                <span className="manager-dashboard-participants">
                  {training.participants} enrolled
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="manager-dashboard-panel">
          <div className="manager-dashboard-panel-header">
            <div>
              <CalendarDays size={20} />
              <h2>Upcoming Holidays</h2>
            </div>
          </div>

          <div className="manager-dashboard-holiday-list">
            {upcomingHolidays.map((holiday) => (
              <div className="manager-dashboard-holiday-item" key={holiday.id}>
                <div className="manager-dashboard-holiday-date">
                  <span>
                    {new Date(`${holiday.date}T00:00:00`).toLocaleDateString(
                      "en-GB",
                      { day: "2-digit" }
                    )}
                  </span>
                  <small>
                    {new Date(`${holiday.date}T00:00:00`).toLocaleDateString(
                      "en-GB",
                      { month: "short" }
                    )}
                  </small>
                </div>
                <div className="manager-dashboard-holiday-info">
                  <h3>{holiday.name}</h3>
                  <span>{holiday.type}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="manager-dashboard-panel manager-dashboard-activity-panel">
        <div className="manager-dashboard-panel-header">
          <div>
            <Activity size={20} />
            <h2>Recent Activities</h2>
          </div>
          <span>{recentActivities.length} activities</span>
        </div>

        <div className="manager-dashboard-activity-list">
          {recentActivities.map((activity) => {
            const Icon = activityIcons[activity.type] || Activity;

            return (
              <div className="manager-dashboard-activity-item" key={activity.id}>
                <div className={`manager-dashboard-activity-icon ${activity.type}`}>
                  <Icon size={18} />
                </div>
                <div className="manager-dashboard-activity-info">
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </div>
                <span className="manager-dashboard-activity-date">
                  {formatDate(activity.date)}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default ManagerDashboard;
