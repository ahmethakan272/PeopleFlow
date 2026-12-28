
const STORAGE_KEY = "peopleflow_onboarding_tasks";

export const initialTasks = [
  {
    id: 1,
    title: "Complete HR Documentation",
    employee: "John Smith",
    type: "DOCUMENTATION",
    description: "Complete and submit all required HR documents.",
    assignedBy: "Sarah Johnson",
    dueDate: "2025-05-10",
    status: "COMPLETED",
  },
  {
    id: 2,
    title: "Company Orientation",
    employee: "Emily Davis",
    type: "ORIENTATION",
    description: "Attend the company introduction session.",
    assignedBy: "Sarah Johnson",
    dueDate: "2025-05-18",
    status: "IN_PROGRESS",
  },
  {
    id: 3,
    title: "IT Equipment Setup",
    employee: "Michael Brown",
    type: "IT_SETUP",
    description: "Receive and configure company equipment.",
    assignedBy: "David Wilson",
    dueDate: "2025-05-12",
    status: "PENDING",
  },
  {
    id: 4,
    title: "Security Training",
    employee: "Anna Taylor",
    type: "TRAINING",
    description: "Complete mandatory security awareness training.",
    assignedBy: "Sarah Johnson",
    dueDate: "2025-04-20",
    status: "PENDING",
  },
  {
    id: 5,
    title: "Department Introduction",
    employee: "James Wilson",
    type: "ORIENTATION",
    description: "Meet the department team and manager.",
    assignedBy: "David Wilson",
    dueDate: "2025-05-22",
    status: "IN_PROGRESS",
  },
];

export function getTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getTaskById(id) {
  return getTasks().find((task) => String(task.id) === String(id));
}

export function getNextTaskId() {
  const tasks = getTasks();
  return tasks.length
    ? Math.max(...tasks.map((task) => Number(task.id) || 0)) + 1
    : 1;
}

export function getTaskTypeLabel(type) {
  const labels = {
    DOCUMENTATION: "Documentation",
    ORIENTATION: "Orientation",
    IT_SETUP: "IT Setup",
    TRAINING: "Training",
    OTHER: "Other",
  };

  return labels[type] || type;
}

export function getTaskStatusLabel(status) {
  const labels = {
    PENDING: "Pending",
    IN_PROGRESS: "In Progress",
    COMPLETED: "Completed",
  };

  return labels[status] || status;
}
