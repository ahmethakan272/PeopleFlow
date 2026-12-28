const STORAGE_KEY = "peopleflow_employee_dashboard";

const initialDashboardData = {
  employeeName: "John Smith",
  employeeId: "EMP-001",
  department: "Engineering",
  position: "Software Developer",

  stats: {
    leaveBalance: 12,
    pendingLeaves: 2,
    attendanceRate: 96,
    completedTrainings: 4,
  },

  upcomingHolidays: [
    {
      id: 1,
      name: "New Year's Day",
      date: "2027-01-01",
    },
    {
      id: 2,
      name: "National Sovereignty and Children's Day",
      date: "2027-04-23",
    },
  ],

  upcomingTrainings: [
    {
      id: 1,
      title: "React Fundamentals",
      date: "2026-12-29",
      duration: "20 Hours",
    },
    {
      id: 2,
      title: "Leadership Skills",
      date: "2027-01-10",
      duration: "8 Hours",
    },
  ],

  recentActivities: [
    {
      id: 1,
      title: "Leave request submitted",
      date: "2026-12-27",
      status: "Pending",
    },
    {
      id: 2,
      title: "React Fundamentals training completed",
      date: "2026-12-20",
      status: "Completed",
    },
    {
      id: 3,
      title: "Attendance recorded",
      date: "2026-12-18",
      status: "Completed",
    },
  ],
};

export const getEmployeeDashboardData = () => {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (storedData) {
    return JSON.parse(storedData);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialDashboardData)
  );

  return initialDashboardData;
};

export const saveEmployeeDashboardData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};