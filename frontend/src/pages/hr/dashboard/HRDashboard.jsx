
import {
  Users,
  BriefcaseBusiness,
  CalendarClock,
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Clock,
  UserCheck,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";

import "./HRDashboard.css";

const stats = [
  {
    title: "Total Employees",
    value: "290",
    change: "+12%",
    positive: true,
    icon: Users,
    color: "blue",
  },
  {
    title: "Open Positions",
    value: "12",
    change: "+3",
    positive: true,
    icon: BriefcaseBusiness,
    color: "green",
  },
  {
    title: "Pending Leaves",
    value: "18",
    change: "-2.1%",
    positive: false,
    icon: CalendarClock,
    color: "orange",
  },
  {
    title: "Pending Expenses",
    value: "7",
    change: "+2",
    positive: false,
    icon: Receipt,
    color: "purple",
  },
];

const activities = [
  {
    name: "Sarah Johnson",
    action: "submitted a leave request",
    time: "10 minutes ago",
    type: "leave",
  },
  {
    name: "Michael Brown",
    action: "completed onboarding",
    time: "1 hour ago",
    type: "employee",
  },
  {
    name: "Emily Davis",
    action: "submitted an expense claim",
    time: "3 hours ago",
    type: "expense",
  },
  {
    name: "James Wilson",
    action: "registered for a training",
    time: "5 hours ago",
    type: "training",
  },
];

const leaveRequests = [
  {
    name: "Sarah Johnson",
    department: "Marketing",
    type: "Annual Leave",
    dates: "Dec 28 - Dec 30",
    status: "Pending",
  },
  {
    name: "David Miller",
    department: "Engineering",
    type: "Sick Leave",
    dates: "Dec 27 - Dec 28",
    status: "Pending",
  },
  {
    name: "Emma Wilson",
    department: "Finance",
    type: "Annual Leave",
    dates: "Dec 29 - Dec 31",
    status: "Approved",
  },
];

const chartData = [
  { month: "Jul", value: 55 },
  { month: "Aug", value: 68 },
  { month: "Sep", value: 62 },
  { month: "Oct", value: 78 },
  { month: "Nov", value: 72 },
  { month: "Dec", value: 90 },
];

const upcomingTrainings = [
  {
    title: "Leadership Development",
    provider: "PeopleGrowth",
    date: "Dec 28 - Dec 30",
    participants: 12,
  },
  {
    title: "Communication Skills",
    provider: "SkillUp",
    date: "Dec 30 - Dec 31",
    participants: 18,
  },
  {
    title: "Workplace Safety",
    provider: "SafeWork Academy",
    date: "Jan 05 - Jan 06",
    participants: 24,
  },
];

function HRDashboard() {
  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="hr-dashboard">
      <div className="hr-dashboard-header">
        <div>
          <h1>HR Dashboard</h1>
          <p>Welcome back! Here's your human resources overview.</p>
        </div>
        <div className="hr-dashboard-date">{currentDate}</div>
      </div>

      <div className="hr-dashboard-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="hr-stat-card" key={stat.title}>
              <div className="hr-stat-card-top">
                <div className={`hr-stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>
                <button className="hr-stat-more" type="button">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <p className="hr-stat-title">{stat.title}</p>

              <div className="hr-stat-bottom">
                <h2>{stat.value}</h2>
                <span className={stat.positive ? "hr-stat-positive" : "hr-stat-negative"}>
                  {stat.positive ? (
                    <ArrowUpRight size={15} />
                  ) : (
                    <ArrowDownRight size={15} />
                  )}
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hr-dashboard-grid">
        <section className="hr-dashboard-card hr-employee-chart">
          <div className="hr-section-header">
            <div>
              <h3>Employee Overview</h3>
              <p>Employee growth during the last 6 months</p>
            </div>
            <span className="hr-period-label">Last 6 months</span>
          </div>

          <div className="hr-chart-summary">
            <h2>248</h2>
            <span>+12% from last period</span>
          </div>

          <div className="hr-chart">
            <div className="hr-chart-grid-lines">
              <span>300</span>
              <span>225</span>
              <span>150</span>
              <span>75</span>
              <span>0</span>
            </div>

            <div className="hr-chart-bars">
              {chartData.map((item) => (
                <div className="hr-chart-column" key={item.month}>
                  <div className="hr-chart-bar-wrapper">
                    <div
                      className="hr-chart-bar"
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span>{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="hr-dashboard-card hr-activity-card">
          <div className="hr-section-header">
            <div>
              <h3>Recent Activities</h3>
              <p>Latest HR updates</p>
            </div>
          </div>

          <div className="hr-activity-list">
            {activities.map((activity, index) => (
              <div className="hr-activity-item" key={index}>
                <div className={`hr-activity-icon ${activity.type}`}>
                  {activity.type === "leave" && <Clock size={17} />}
                  {activity.type === "employee" && <UserCheck size={17} />}
                  {activity.type === "expense" && <Receipt size={17} />}
                  {activity.type === "training" && <GraduationCap size={17} />}
                </div>

                <div className="hr-activity-info">
                  <p>
                    <strong>{activity.name}</strong> {activity.action}
                  </p>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="hr-dashboard-card hr-leave-card">
        <div className="hr-section-header">
          <div>
            <h3>Recent Leave Requests</h3>
            <p>Overview of employee leave applications</p>
          </div>
        </div>

        <div className="hr-table-wrapper">
          <table className="hr-dashboard-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Leave Type</th>
                <th>Dates</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaveRequests.map((request) => (
                <tr key={request.name}>
                  <td className="hr-employee-name">{request.name}</td>
                  <td>{request.department}</td>
                  <td>{request.type}</td>
                  <td>{request.dates}</td>
                  <td>
                    <span className={`hr-leave-status ${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="hr-dashboard-card hr-training-card">
        <div className="hr-section-header">
          <div>
            <h3>Upcoming Trainings</h3>
            <p>Scheduled employee training programs</p>
          </div>
        </div>

        <div className="hr-training-list">
          {upcomingTrainings.map((training) => (
            <div className="hr-training-item" key={training.title}>
              <div className="hr-training-icon">
                <GraduationCap size={21} />
              </div>
              <div className="hr-training-info">
                <h4>{training.title}</h4>
                <p>{training.provider} · {training.date}</p>
              </div>
              <span className="hr-training-participants">
                {training.participants} participants
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HRDashboard;
