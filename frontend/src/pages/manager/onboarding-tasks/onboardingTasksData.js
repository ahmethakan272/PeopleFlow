const STORAGE_KEY = "peopleflow_manager_onboarding_tasks";

const initialTasks = [
  {
    id: "ONB-001",
    title: "Complete Company Orientation",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    assignedBy: "Manager",
    taskType: "Orientation",
    assignedDate: "2026-12-20",
    dueDate: "2026-12-30",
    status: "Pending",
    description: "Complete the company introduction and orientation program.",
  },
  {
    id: "ONB-002",
    title: "Set Up Development Environment",
    employeeId: "EMP-005",
    employeeName: "James Anderson",
    department: "Engineering",
    assignedBy: "Manager",
    taskType: "Technical",
    assignedDate: "2026-12-18",
    dueDate: "2026-12-28",
    status: "In Progress",
    description: "Install and configure the required development tools.",
  },
  {
    id: "ONB-003",
    title: "Review Finance Procedures",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    assignedBy: "HR",
    taskType: "Documentation",
    assignedDate: "2026-12-15",
    dueDate: "2026-12-22",
    status: "Completed",
    description: "Read and review internal finance procedures.",
  },
  {
    id: "ONB-004",
    title: "Meet the Marketing Team",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Marketing",
    assignedBy: "Manager",
    taskType: "Orientation",
    assignedDate: "2026-12-24",
    dueDate: "2027-01-05",
    status: "Pending",
    description: "Meet team members and learn about team responsibilities.",
  },
  {
    id: "ONB-005",
    title: "Complete Security Training",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "HR",
    assignedBy: "HR",
    taskType: "Training",
    assignedDate: "2026-12-10",
    dueDate: "2026-12-25",
    status: "Overdue",
    description: "Complete the mandatory information security training.",
  },
];

export const getOnboardingTasks = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      return JSON.parse(stored);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
    return initialTasks;
  } catch (error) {
    console.error("Onboarding tasks could not be loaded:", error);
    return initialTasks;
  }
};

export const getOnboardingTaskById = (id) => {
  return getOnboardingTasks().find((task) => task.id === id);
};

export const getOnboardingStats = (tasks) => ({
  total: tasks.length,
  pending: tasks.filter((task) => task.status === "Pending").length,
  inProgress: tasks.filter((task) => task.status === "In Progress").length,
  completed: tasks.filter((task) => task.status === "Completed").length,
  overdue: tasks.filter((task) => task.status === "Overdue").length,
});