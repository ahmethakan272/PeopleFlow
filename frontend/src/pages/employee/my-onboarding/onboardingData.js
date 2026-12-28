const STORAGE_KEY = "peopleflow_employee_onboarding";

const initialTasks = [
  {
    id: "ONB-EMP-001",
    employeeId: "EMP-001",
    title: "Complete Employee Information",
    description:
      "Review and complete your personal and contact information.",
    category: "Documentation",
    assignedBy: "Sarah Johnson",
    assignedDate: "2026-12-20",
    dueDate: "2026-12-30",
    status: "Completed",
    priority: "High",
  },
  {
    id: "ONB-EMP-002",
    employeeId: "EMP-001",
    title: "Read Employee Handbook",
    description:
      "Read the company handbook and become familiar with company policies.",
    category: "Documentation",
    assignedBy: "Sarah Johnson",
    assignedDate: "2026-12-20",
    dueDate: "2027-01-02",
    status: "Pending",
    priority: "Medium",
  },
  {
    id: "ONB-EMP-003",
    employeeId: "EMP-001",
    title: "Attend Welcome Meeting",
    description:
      "Participate in the employee welcome and introduction meeting.",
    category: "Meeting",
    assignedBy: "Michael Brown",
    assignedDate: "2026-12-22",
    dueDate: "2027-01-03",
    status: "Pending",
    priority: "High",
  },
  {
    id: "ONB-EMP-004",
    employeeId: "EMP-001",
    title: "Complete Security Training",
    description:
      "Complete the mandatory company security awareness training.",
    category: "Training",
    assignedBy: "David Wilson",
    assignedDate: "2026-12-23",
    dueDate: "2027-01-05",
    status: "In Progress",
    priority: "High",
  },
  {
    id: "ONB-EMP-005",
    employeeId: "EMP-001",
    title: "Meet Your Team",
    description:
      "Meet your department colleagues and learn about team responsibilities.",
    category: "Team Introduction",
    assignedBy: "Michael Brown",
    assignedDate: "2026-12-24",
    dueDate: "2027-01-07",
    status: "Pending",
    priority: "Low",
  },
];

export const getOnboardingTasks = () => {
  const storedTasks = localStorage.getItem(STORAGE_KEY);

  if (storedTasks) {
    return JSON.parse(storedTasks);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));

  return initialTasks;
};

export const saveOnboardingTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const getOnboardingTaskById = (id) => {
  return getOnboardingTasks().find((task) => task.id === id);
};

export const updateOnboardingTaskStatus = (id, status) => {
  const tasks = getOnboardingTasks();

  const updatedTasks = tasks.map((task) =>
    task.id === id ? { ...task, status } : task
  );

  saveOnboardingTasks(updatedTasks);

  return updatedTasks;
};

export const getOnboardingStats = () => {
  const tasks = getOnboardingTasks();

  return {
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "Completed").length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    inProgress: tasks.filter((task) => task.status === "In Progress").length,
  };
};