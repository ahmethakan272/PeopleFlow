
const initialPositions = [
  {
    id: 1,
    title: "Frontend Developer",
    department: "IT",
    description: "Develops and maintains user interfaces.",
    employeeCount: 8,
    active: true,
  },
  {
    id: 2,
    title: "Backend Developer",
    department: "IT",
    description: "Builds and maintains backend services.",
    employeeCount: 6,
    active: true,
  },
  {
    id: 3,
    title: "HR Specialist",
    department: "Human Resources",
    description: "Manages employee relations and HR processes.",
    employeeCount: 4,
    active: true,
  },
  {
    id: 4,
    title: "UI/UX Designer",
    department: "Design",
    description: "Designs user experiences and interfaces.",
    employeeCount: 3,
    active: true,
  },
  {
    id: 5,
    title: "Financial Analyst",
    department: "Finance",
    description: "Analyzes financial data and prepares reports.",
    employeeCount: 2,
    active: false,
  },
  {
    id: 6,
    title: "Project Manager",
    department: "Management",
    description: "Coordinates projects and team activities.",
    employeeCount: 3,
    active: true,
  },
];

const STORAGE_KEY = "peopleflow_positions";

export const getPositions = () => {
  const storedPositions = localStorage.getItem(STORAGE_KEY);

  if (storedPositions) {
    try {
      return JSON.parse(storedPositions);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPositions));
  return initialPositions;
};

export const savePositions = (positions) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
};

export const getPositionById = (id) => {
  return getPositions().find(
    (position) => position.id === Number(id)
  );
};
