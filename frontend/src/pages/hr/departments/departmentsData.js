
const STORAGE_KEY = "peopleflow_hr_departments";

const initialDepartments = [
  {
    id: "HRD-001",
    name: "Human Resources",
    code: "HR",
    description: "Employee management and HR operations.",
    manager: "Sarah Johnson",
    location: "Head Office",
    employeeCount: 8,
    status: "Active",
  },
  {
    id: "HRD-002",
    name: "Engineering",
    code: "ENG",
    description: "Software development and technical operations.",
    manager: "Michael Brown",
    location: "Technology Office",
    employeeCount: 25,
    status: "Active",
  },
  {
    id: "HRD-003",
    name: "Finance",
    code: "FIN",
    description: "Financial planning and accounting.",
    manager: "Emily Davis",
    location: "Head Office",
    employeeCount: 6,
    status: "Active",
  },
  {
    id: "HRD-004",
    name: "Marketing",
    code: "MKT",
    description: "Marketing and brand management.",
    manager: "David Wilson",
    location: "Marketing Office",
    employeeCount: 10,
    status: "Inactive",
  },
];

export const getDepartments = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDepartments));
  return initialDepartments;
};

export const saveDepartments = (departments) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(departments));
};

export const getDepartmentById = (id) => {
  return getDepartments().find((department) => department.id === id);
};

export const addDepartment = (department) => {
  const departments = getDepartments();

  const newDepartment = {
    ...department,
    id: `HRD-${Date.now()}`,
  };

  saveDepartments([...departments, newDepartment]);
  return newDepartment;
};

export const updateDepartment = (id, updatedData) => {
  const departments = getDepartments().map((department) =>
    department.id === id
      ? { ...department, ...updatedData }
      : department
  );

  saveDepartments(departments);
};

export const deleteDepartment = (id) => {
  const departments = getDepartments().filter(
    (department) => department.id !== id
  );

  saveDepartments(departments);
};
