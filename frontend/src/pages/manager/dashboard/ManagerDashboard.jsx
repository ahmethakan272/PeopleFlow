import { useEffect, useState } from "react";
import {
  Users,
  CalendarClock,
  UserCheck,
  TrendingUp,
  Receipt,
  GraduationCap,
  CalendarDays,
  Clock,
} from "lucide-react";

import api from "../../../api/axios";
import "./ManagerDashboard.css";

function ManagerDashboard() {
  const [dashboard, setDashboard] = useState({
    team: [],
    leaves: [],
    trainings: [],
    holidays: [],
    stats: {
      totalTeamMembers: 0,
      pendingLeaves: 0,
      presentToday: 0,
      absentToday: 0,
      averagePerformance: null,
      pendingExpenses: 0,
    },
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getLocalDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = getLocalDate(new Date());

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 90);
  const rangeEndDate = getLocalDate(endDate);

  const getArray = (response) =>
    Array.isArray(response?.data) ? response.data : [];

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateRange = (startDate, endDate) => {
    if (!startDate) return "-";

    if (!endDate || startDate === endDate) {
      return formatDate(startDate);
    }

    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
  };

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        // Manager'ın kendi ekibi
        const teamResponse = await api.get("/employees/manager");
        const team = getArray(teamResponse);

        const teamIds = new Set(team.map((employee) => employee.id));

        // Diğer dashboard verilerini paralel olarak getir
        const results = await Promise.allSettled([
          api.get("/attendances/date", {
            params: { workDate: today },
          }),
          api.get("/expense-claims/status", {
            params: { status: "PENDING" },
          }),
          api.get("/trainings/start-date/range", {
            params: {
              startDate: today,
              endDate: rangeEndDate,
            },
          }),
          api.get("/holidays/date-range", {
            params: {
              startDate: today,
              endDate: rangeEndDate,
            },
          }),
        ]);

        const [
          attendanceResult,
          expensesResult,
          trainingsResult,
          holidaysResult,
        ] = results;

        // Her ekip üyesinin izin kayıtlarını ayrı ayrı getir
        const leaveResults = await Promise.allSettled(
          team.map((employee) =>
            api.get(`/leave-requests/employee/${employee.id}`)
          )
        );

        const leaves = leaveResults
          .filter((result) => result.status === "fulfilled")
          .flatMap((result) => getArray(result.value));

        // Her ekip üyesinin performans değerlendirmelerini getir
        const performanceResults = await Promise.allSettled(
          team.map((employee) =>
            api.get(`/performance-evaluations/employee/${employee.id}`)
          )
        );

        const attendance =
          attendanceResult.status === "fulfilled"
            ? getArray(attendanceResult.value)
            : [];

        const expenses =
          expensesResult.status === "fulfilled"
            ? getArray(expensesResult.value)
            : [];

        const trainings =
          trainingsResult.status === "fulfilled"
            ? getArray(trainingsResult.value)
            : [];

        const holidays =
          holidaysResult.status === "fulfilled"
            ? getArray(holidaysResult.value)
            : [];

        // Sadece kendi ekibinin devam kayıtları
        const teamAttendance = attendance.filter((item) =>
          teamIds.has(item.employeeId)
        );

        const presentToday = teamAttendance.filter(
          (item) => item.status === "PRESENT"
        ).length;

        const absentToday = teamAttendance.filter(
          (item) => item.status === "ABSENT"
        ).length;

        // Ekibin bekleyen izinleri
        const pendingLeaves = leaves.filter(
          (leave) => leave.status === "PENDING"
        ).length;

        // Sadece kendi ekibinin bekleyen masrafları
        const pendingExpenses = expenses.filter(
          (expense) => teamIds.has(expense.employeeId)
        ).length;

        // Performans ortalaması
        const performanceScores = performanceResults
          .filter((result) => result.status === "fulfilled")
          .flatMap((result) => getArray(result.value))
          .map((evaluation) => Number(evaluation.averageScore))
          .filter((score) => Number.isFinite(score));

        const averagePerformance = performanceScores.length
          ? performanceScores.reduce((total, score) => total + score, 0) /
            performanceScores.length
          : null;

        // Yaklaşan eğitimler
        const upcomingTrainings = trainings
          .filter(
            (training) =>
              training.startDate &&
              training.startDate >= today
          )
          .sort((a, b) => a.startDate.localeCompare(b.startDate));

        // Yaklaşan aktif tatiller
        const upcomingHolidays = holidays
          .filter(
            (holiday) =>
              holiday.active === true &&
              holiday.startDate &&
              holiday.endDate >= today
          )
          .sort((a, b) => a.startDate.localeCompare(b.startDate));

        // Son izin talepleri
        const recentLeaves = [...leaves]
          .sort(
            (a, b) =>
              new Date(b.createdAt || 0) -
              new Date(a.createdAt || 0)
          )
          .slice(0, 5);

        if (!isMounted) return;

        setDashboard({
          team,
          leaves: recentLeaves,
          trainings: upcomingTrainings,
          holidays: upcomingHolidays,
          stats: {
            totalTeamMembers: team.length,
            pendingLeaves,
            presentToday,
            absentToday,
            averagePerformance,
            pendingExpenses,
          },
        });

        // Hangi veri isteklerinin başarısız olduğunu kontrol et
        const hasFailedRequest =
          results.some((result) => result.status === "rejected") ||
          leaveResults.some((result) => result.status === "rejected");

        if (hasFailedRequest) {
          setError("Some dashboard information could not be loaded.");
        }
      } catch (err) {
        console.error("Manager dashboard error:", err);

        if (isMounted) {
          setError("Dashboard information could not be loaded.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [today, rangeEndDate]);

  const { stats } = dashboard;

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
      value:
        stats.averagePerformance !== null
          ? stats.averagePerformance.toFixed(1)
          : "-",
      icon: TrendingUp,
      color: "purple",
      description: "Average team evaluation score",
    },
    {
      title: "Pending Expenses",
      value: stats.pendingExpenses,
      icon: Receipt,
      color: "red",
      description: "Team expense claims awaiting review",
    },
  ];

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

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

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
                <h2>{loading ? "..." : card.value}</h2>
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
            <span>{dashboard.trainings.length} upcoming</span>
          </div>

          <div className="manager-dashboard-training-list">
            {loading ? (
              <p>Loading trainings...</p>
            ) : dashboard.trainings.length === 0 ? (
              <p>No upcoming trainings found.</p>
            ) : (
              dashboard.trainings.map((training) => (
                <div
                  className="manager-dashboard-training-item"
                  key={training.id}
                >
                  <div className="manager-dashboard-training-icon">
                    <GraduationCap size={20} />
                  </div>

                  <div className="manager-dashboard-training-info">
                    <h3>{training.title}</h3>
                    <div>
                      <span>
                        <CalendarDays size={14} />
                        {formatDateRange(
                          training.startDate,
                          training.endDate
                        )}
                      </span>

                      {training.instructor && (
                        <span>
                          <UserCheck size={14} />
                          {training.instructor}
                        </span>
                      )}

                      {training.durationHours != null && (
                        <span>
                          <Clock size={14} />
                          {training.durationHours} hours
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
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
            {loading ? (
              <p>Loading holidays...</p>
            ) : dashboard.holidays.length === 0 ? (
              <p>No upcoming holidays found.</p>
            ) : (
              dashboard.holidays.map((holiday) => (
                <div
                  className="manager-dashboard-holiday-item"
                  key={holiday.id}
                >
                  <div className="manager-dashboard-holiday-date">
                    <span>
                      {new Date(
                        `${holiday.startDate}T00:00:00`
                      ).toLocaleDateString("en-GB", {
                        day: "2-digit",
                      })}
                    </span>
                    <small>
                      {new Date(
                        `${holiday.startDate}T00:00:00`
                      ).toLocaleDateString("en-GB", {
                        month: "short",
                      })}
                    </small>
                  </div>

                  <div className="manager-dashboard-holiday-info">
                    <h3>{holiday.name}</h3>
                    <span>
                      {holiday.officialHoliday
                        ? "Official Holiday"
                        : "Holiday"}
                      {holiday.endDate !== holiday.startDate &&
                        ` • Until ${formatDate(holiday.endDate)}`}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      <section className="manager-dashboard-panel manager-dashboard-activity-panel">
        <div className="manager-dashboard-panel-header">
          <div>
            <CalendarClock size={20} />
            <h2>Recent Leave Requests</h2>
          </div>
          <span>{dashboard.leaves.length} requests</span>
        </div>

        <div className="manager-dashboard-activity-list">
          {loading ? (
            <p>Loading leave requests...</p>
          ) : dashboard.leaves.length === 0 ? (
            <p>No leave requests found.</p>
          ) : (
            dashboard.leaves.map((leave) => (
              <div
                className="manager-dashboard-activity-item"
                key={leave.id}
              >
                <div className="manager-dashboard-activity-icon leave">
                  <CalendarClock size={18} />
                </div>

                <div className="manager-dashboard-activity-info">
                  <h3>
                    {leave.employeeName || "Employee"} -{" "}
                    {leave.leaveType || "Leave Request"}
                  </h3>
                  <p>
                    {formatDateRange(leave.startDate, leave.endDate)}
                    {" • "}
                    {leave.status || "Unknown"}
                  </p>
                </div>

                <span className="manager-dashboard-activity-date">
                  {formatDate(leave.createdAt?.split("T")[0])}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default ManagerDashboard;
