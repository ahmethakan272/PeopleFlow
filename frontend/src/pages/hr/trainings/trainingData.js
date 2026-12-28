
const STORAGE_KEY = "peopleflow_hr_trainings";

const initialTrainings = [
  {
    id: "HRT-001",
    title: "Workplace Communication",
    category: "Soft Skills",
    trainer: "Sarah Johnson",
    department: "Human Resources",
    trainingType: "Internal",
    location: "Meeting Room A",
    startDate: "2026-12-15",
    endDate: "2026-12-15",
    startTime: "09:00",
    endTime: "12:00",
    capacity: 20,
    enrolledCount: 15,
    status: "Completed",
    description: "Effective communication in the workplace.",
    requirements: "No previous experience required.",
  },
  {
    id: "HRT-002",
    title: "Advanced Excel Training",
    category: "Technical",
    trainer: "Michael Brown",
    department: "Finance",
    trainingType: "Internal",
    location: "Computer Lab",
    startDate: "2026-12-29",
    endDate: "2026-12-29",
    startTime: "10:00",
    endTime: "16:00",
    capacity: 15,
    enrolledCount: 12,
    status: "Scheduled",
    description: "Advanced Excel formulas, pivot tables and reporting.",
    requirements: "Basic Excel knowledge.",
  },
  {
    id: "HRT-003",
    title: "Leadership Development",
    category: "Management",
    trainer: "David Wilson",
    department: "Management",
    trainingType: "External",
    location: "Conference Center",
    startDate: "2027-01-10",
    endDate: "2027-01-11",
    startTime: "09:00",
    endTime: "17:00",
    capacity: 25,
    enrolledCount: 18,
    status: "Scheduled",
    description: "Leadership and team management skills.",
    requirements: "For team leaders and managers.",
  },
  {
    id: "HRT-004",
    title: "Cybersecurity Awareness",
    category: "Technical",
    trainer: "James Anderson",
    department: "IT",
    trainingType: "Online",
    location: "Online",
    startDate: "2027-01-20",
    endDate: "2027-01-20",
    startTime: "13:00",
    endTime: "15:00",
    capacity: 50,
    enrolledCount: 0,
    status: "Open",
    description: "Cybersecurity awareness and safe digital practices.",
    requirements: "None.",
  },
];

export const getTrainings = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTrainings));
    return initialTrainings;
  }

  return JSON.parse(stored);
};

export const saveTrainings = (trainings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trainings));
};

export const getTrainingById = (id) => {
  return getTrainings().find((training) => training.id === id);
};

export const addTraining = (training) => {
  const trainings = getTrainings();

  const newTraining = {
    ...training,
    id: `HRT-${Date.now()}`,
  };

  saveTrainings([...trainings, newTraining]);

  return newTraining;
};

export const updateTraining = (id, updatedData) => {
  const trainings = getTrainings();

  const updatedTrainings = trainings.map((training) =>
    training.id === id
      ? { ...training, ...updatedData }
      : training
  );

  saveTrainings(updatedTrainings);

  return updatedTrainings.find((training) => training.id === id);
};

export const deleteTraining = (id) => {
  const trainings = getTrainings();

  const updatedTrainings = trainings.filter(
    (training) => training.id !== id
  );

  saveTrainings(updatedTrainings);
};
