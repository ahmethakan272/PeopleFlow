const STORAGE_KEY = "peopleflow_employee_trainings";

const initialTrainings = [
  {
    id: "TRN-EMP-001",
    employeeId: "EMP-001",
    title: "Advanced React Development",
    category: "Technical",
    instructor: "Sarah Johnson",
    startDate: "2026-12-10",
    endDate: "2026-12-20",
    duration: "10 Days",
    status: "Completed",
    progress: 100,
    description:
      "Advanced React concepts, hooks, state management and application architecture.",
    certificate: true,
  },
  {
    id: "TRN-EMP-002",
    employeeId: "EMP-001",
    title: "Effective Communication",
    category: "Soft Skills",
    instructor: "Michael Brown",
    startDate: "2027-01-05",
    endDate: "2027-01-12",
    duration: "7 Days",
    status: "Upcoming",
    progress: 0,
    description:
      "Communication skills, active listening and effective workplace collaboration.",
    certificate: false,
  },
  {
    id: "TRN-EMP-003",
    employeeId: "EMP-001",
    title: "Cybersecurity Awareness",
    category: "Security",
    instructor: "David Wilson",
    startDate: "2026-11-01",
    endDate: "2026-11-05",
    duration: "5 Days",
    status: "Completed",
    progress: 100,
    description:
      "Cybersecurity fundamentals, data protection and safe working practices.",
    certificate: true,
  },
  {
    id: "TRN-EMP-004",
    employeeId: "EMP-001",
    title: "Project Management Fundamentals",
    category: "Management",
    instructor: "Emily Davis",
    startDate: "2026-12-28",
    endDate: "2027-01-08",
    duration: "12 Days",
    status: "In Progress",
    progress: 45,
    description:
      "Project planning, task management, risk analysis and teamwork.",
    certificate: false,
  },
];

export const getTrainings = () => {
  const storedTrainings = localStorage.getItem(STORAGE_KEY);

  if (storedTrainings) {
    return JSON.parse(storedTrainings);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialTrainings)
  );

  return initialTrainings;
};

export const saveTrainings = (trainings) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(trainings)
  );
};

export const getTrainingById = (id) => {
  return getTrainings().find(
    (training) => training.id === id
  );
};

export const getTrainingStats = () => {
  const trainings = getTrainings();

  return {
    total: trainings.length,
    completed: trainings.filter(
      (training) => training.status === "Completed"
    ).length,
    inProgress: trainings.filter(
      (training) => training.status === "In Progress"
    ).length,
    upcoming: trainings.filter(
      (training) => training.status === "Upcoming"
    ).length,
  };
};