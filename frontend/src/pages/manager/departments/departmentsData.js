
const STORAGE_KEY = "peopleflow_manager_departments";

const initialDepartments = [
  {
    id: "DEPT-001",
    name: "Engineering",
    code: "ENG",
    description: "Software development and technical operations.",
    manager: "Sarah Johnson",
    location: "Technology Office",
    employeeCount: 25,
    status: "Active",
  },
  {
    id: "DEPT-002",
    name: "Human Resources",
    code: "HR",
    description: "Employee management and HR operations.",
    manager: "David Wilson",
    location: "Head Office",
    employeeCount: 8,
    status: "Active",
  },
  {
    id: "DEPT-003",
    name: "Finance",
    code: "FIN",
    description: "Financial planning and accounting.",
    manager: "Emily Davis",
    location: "Head Office",
    employeeCount: 6,
    status: "Active",
  },
  {
    id: "DEPT-004",
    name: "Marketing",
    code: "MKT",
    description: "Marketing and brand management.",
    manager: "Michael Brown",
    location: "Marketing Office",
    employeeCount: 10,
    status: "Inactive",
  },
];

export const getDepartments = () => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (storedData) {
      return JSON.parse(storedData);
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialDepartments)
    );

    return initialDepartments;
  } catch (error) {
    console.error("Error loading departments:", error);
    return initialDepartments;
  }
};

export const getDepartmentById = (id) => {
  return getDepartments().find(
    (department) => department.id === id
  );
};
