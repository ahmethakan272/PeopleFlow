
export const managerDashboardData = {
  stats: {
    totalTeamMembers: 12,
    pendingLeaves: 4,
    presentToday: 9,
    absentToday: 2,
    averagePerformance: 86,
    pendingExpenses: 3,
  },

  upcomingTrainings: [
    {
      id: "TR-001",
      title: "Advanced Excel Training",
      date: "2026-12-29",
      time: "10:00",
      location: "Computer Lab",
      participants: 12,
    },
    {
      id: "TR-002",
      title: "Leadership Development",
      date: "2027-01-10",
      time: "09:00",
      location: "Conference Center",
      participants: 18,
    },
    {
      id: "TR-003",
      title: "Cybersecurity Awareness",
      date: "2027-01-20",
      time: "13:00",
      location: "Online",
      participants: 0,
    },
  ],

  upcomingHolidays: [
    {
      id: "HOL-001",
      name: "New Year's Day",
      date: "2027-01-01",
      type: "National",
    },
    {
      id: "HOL-002",
      name: "National Sovereignty and Children's Day",
      date: "2027-04-23",
      type: "National",
    },
    {
      id: "HOL-003",
      name: "Labour and Solidarity Day",
      date: "2027-05-01",
      type: "National",
    },
  ],

  recentActivities: [
    {
      id: "ACT-001",
      title: "Leave request submitted",
      description: "John Smith submitted a leave request.",
      date: "2026-12-27",
      type: "leave",
    },
    {
      id: "ACT-002",
      title: "Performance evaluation completed",
      description: "Emily Davis's evaluation was completed.",
      date: "2026-12-26",
      type: "performance",
    },
    {
      id: "ACT-003",
      title: "Expense claim submitted",
      description: "Michael Brown submitted an expense claim.",
      date: "2026-12-25",
      type: "expense",
    },
    {
      id: "ACT-004",
      title: "Training scheduled",
      description: "Cybersecurity Awareness training was scheduled.",
      date: "2026-12-24",
      type: "training",
    },
  ],
};
