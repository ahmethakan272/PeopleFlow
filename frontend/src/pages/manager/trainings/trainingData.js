const STORAGE_KEY = "peopleflow_manager_trainings";

const initialTrainings = [
  {
    id: "TRN-001",
    title: "React Fundamentals",
    category: "Technical",
    instructor: "Sarah Johnson",
    startDate: "2026-12-15",
    endDate: "2026-12-29",
    duration: 20,
    location: "Online",
    status: "Ongoing",
    participants: [
      { employeeId: "EMP-001", employeeName: "John Smith" },
      { employeeId: "EMP-005", employeeName: "James Anderson" },
    ],
    description: "React temel kavramları ve component geliştirme eğitimi.",
  },
  {
    id: "TRN-002",
    title: "Financial Reporting",
    category: "Professional",
    instructor: "Michael Scott",
    startDate: "2026-12-10",
    endDate: "2026-12-20",
    duration: 12,
    location: "Training Room A",
    status: "Completed",
    participants: [
      { employeeId: "EMP-002", employeeName: "Emily Davis" },
    ],
    description: "Finansal raporlama ve analiz eğitimi.",
  },
  {
    id: "TRN-003",
    title: "Leadership Skills",
    category: "Management",
    instructor: "David Miller",
    startDate: "2027-01-10",
    endDate: "2027-01-12",
    duration: 8,
    location: "Conference Room",
    status: "Upcoming",
    participants: [
      { employeeId: "EMP-004", employeeName: "David Wilson" },
    ],
    description: "Liderlik ve ekip yönetimi eğitimi.",
  },
  {
    id: "TRN-004",
    title: "Effective Communication",
    category: "Soft Skills",
    instructor: "Anna Brown",
    startDate: "2027-01-15",
    endDate: "2027-01-16",
    duration: 6,
    location: "Online",
    status: "Upcoming",
    participants: [
      { employeeId: "EMP-003", employeeName: "Michael Brown" },
      { employeeId: "EMP-002", employeeName: "Emily Davis" },
    ],
    description: "İş yerinde etkili iletişim teknikleri.",
  },
];

export const getTrainings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      return JSON.parse(stored);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTrainings));
    return initialTrainings;
  } catch (error) {
    console.error("Training data could not be loaded:", error);
    return initialTrainings;
  }
};

export const getTrainingById = (id) => {
  return getTrainings().find((training) => training.id === id);
};

export const getTrainingStats = (trainings) => ({
  total: trainings.length,
  ongoing: trainings.filter((training) => training.status === "Ongoing").length,
  upcoming: trainings.filter((training) => training.status === "Upcoming").length,
  completed: trainings.filter((training) => training.status === "Completed").length,
});