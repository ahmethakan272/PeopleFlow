
const STORAGE_KEY = "peopleflow_hr_employees";

const initialEmployees = [
  {
    id: "HR-001",
    employeeNumber: "EMP-1001",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    phone: "+1 555 0101",
    department: "Human Resources",
    position: "HR Specialist",
    employmentStatus: "ACTIVE",
    hireDate: "2023-04-10",
    manager: "Sarah Johnson",
  },
  {
    id: "HR-002",
    employeeNumber: "EMP-1002",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.davis@example.com",
    phone: "+1 555 0102",
    department: "Finance",
    position: "Accountant",
    employmentStatus: "ACTIVE",
    hireDate: "2022-08-15",
    manager: "Michael Brown",
  },
  {
    id: "HR-003",
    employeeNumber: "EMP-1003",
    firstName: "Daniel",
    lastName: "Wilson",
    email: "daniel.wilson@example.com",
    phone: "+1 555 0103",
    department: "IT",
    position: "Software Developer",
    employmentStatus: "ON_LEAVE",
    hireDate: "2024-01-08",
    manager: "James Taylor",
  },
];

export const getEmployees = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
  return initialEmployees;
};

export const saveEmployees = (employees) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
};

export const getEmployeeById = (id) => {
  return getEmployees().find((employee) => employee.id === id);
};

export const addEmployee = (employee) => {
  const employees = getEmployees();
  const newEmployee = {
    ...employee,
    id: `HR-${Date.now()}`,
  };

  saveEmployees([...employees, newEmployee]);
  return newEmployee;
};

export const updateEmployee = (id, updatedData) => {
  const employees = getEmployees().map((employee) =>
    employee.id === id ? { ...employee, ...updatedData } : employee
  );

  saveEmployees(employees);
};

export const deleteEmployee = (id) => {
  const employees = getEmployees().filter(
    (employee) => employee.id !== id
  );

  saveEmployees(employees);
};
