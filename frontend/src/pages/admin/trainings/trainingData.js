const initialTrainings = [
  {
    id: 1,
    title: "Workplace Safety Training",
    provider: "SafeWork Academy",
    instructor: "David Miller",
    startDate: "2026-12-10",
    endDate: "2026-12-12",
    status: "COMPLETED",
    employee: "John Smith",
    description: "Workplace safety rules and emergency procedures.",
  },
  {
    id: 2,
    title: "Leadership Development",
    provider: "PeopleGrowth",
    instructor: "Sarah Wilson",
    startDate: "2026-12-28",
    endDate: "2026-12-30",
    status: "UPCOMING",
    employee: "Emily Davis",
    description: "Leadership and team management skills.",
  },
  {
    id: 3,
    title: "Communication Skills",
    provider: "SkillUp",
    instructor: "Michael Brown",
    startDate: "2026-12-20",
    endDate: "2026-12-21",
    status: "IN_PROGRESS",
    employee: "John Smith",
    description: "Effective communication and collaboration.",
  },
  {
    id: 4,
    title: "Data Protection Awareness",
    provider: "SecureLearn",
    instructor: "Anna Taylor",
    startDate: "2026-11-15",
    endDate: "2026-11-16",
    status: "COMPLETED",
    employee: "James Wilson",
    description: "Data protection principles and company policies.",
  },
  {
    id: 5,
    title: "Project Management Basics",
    provider: "SkillUp",
    instructor: "David Miller",
    startDate: "2027-01-15",
    endDate: "2027-01-17",
    status: "UPCOMING",
    employee: "John Smith",
    description: "Introduction to project planning and delivery.",
  },
];

const STORAGE_KEY = "peopleflow_trainings";

export function getTrainings() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTrainings));
  return initialTrainings;
}

export function saveTrainings(trainings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trainings));
}

export function getTrainingById(id) {
  return getTrainings().find((training) => String(training.id) === String(id));
}

export function getNextTrainingId() {
  const trainings = getTrainings();
  return trainings.length
    ? Math.max(...trainings.map((training) => Number(training.id) || 0)) + 1
    : 1;
}

export function getTrainingStatusLabel(status) {
  const labels = {
    UPCOMING: "Upcoming",
    IN_PROGRESS: "In Progress",
    COMPLETED: "Completed",
  };

  return labels[status] || status;
}

export function formatTrainingDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString();
}