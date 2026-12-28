
const STORAGE_KEY = "peopleflow_hr_onboarding";

const initialTasks = [
  {
    id: "HRO-001",
    employeeId: "EMP-005",
    employeeName: "James Anderson",
    department: "Engineering",
    taskTitle: "Complete Employment Documents",
    description: "Submit and sign all required employment documents.",
    assignedTo: "Sarah Johnson",
    dueDate: "2026-12-28",
    completedDate: "",
    priority: "High",
    status: "Pending"
  },
  {
    id: "HRO-002",
    employeeId: "EMP-006",
    employeeName: "Sophia Miller",
    department: "Marketing",
    taskTitle: "Company Orientation",
    description: "Attend the company introduction session.",
    assignedTo: "David Wilson",
    dueDate: "2026-12-25",
    completedDate: "2026-12-24",
    priority: "Medium",
    status: "Completed"
  },
  {
    id: "HRO-003",
    employeeId: "EMP-007",
    employeeName: "Daniel Taylor",
    department: "Finance",
    taskTitle: "IT Equipment Setup",
    description: "Prepare laptop and required software access.",
    assignedTo: "Michael Brown",
    dueDate: "2026-12-30",
    completedDate: "",
    priority: "High",
    status: "In Progress"
  },
  {
    id: "HRO-004",
    employeeId: "EMP-008",
    employeeName: "Olivia Thomas",
    department: "Human Resources",
    taskTitle: "Department Introduction",
    description: "Meet the HR team and review department procedures.",
    assignedTo: "Sarah Johnson",
    dueDate: "2026-12-27",
    completedDate: "",
    priority: "Low",
    status: "Pending"
  }
];

export const getOnboardingTasks = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
    return initialTasks;
  }

  return JSON.parse(stored);
};

export const saveOnboardingTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const getOnboardingTaskById = (id) => {
  return getOnboardingTasks().find((task) => task.id === id);
};

export const addOnboardingTask = (task) => {
  const tasks = getOnboardingTasks();

  const newTask = {
    ...task,
    id: `HRO-${Date.now()}`
  };

  saveOnboardingTasks([...tasks, newTask]);
  return newTask;
};

export const updateOnboardingTask = (id, updatedData) => {
  const tasks = getOnboardingTasks();

  saveOnboardingTasks(
    tasks.map((task) =>
      task.id === id ? { ...task, ...updatedData } : task
    )
  );
};

export const deleteOnboardingTask = (id) => {
  const tasks = getOnboardingTasks();
  saveOnboardingTasks(tasks.filter((task) => task.id !== id));
};
