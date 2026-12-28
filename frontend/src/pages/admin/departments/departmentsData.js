
const initialDepartments = [
  {
    id: 1,
    name: "Engineering",
    description: "Software development and technology",
    manager: "John Smith",
    email: "john@peopleflow.com",
    employees: 24,
    color: "blue",
  },
  {
    id: 2,
    name: "Human Resources",
    description: "People operations and recruitment",
    manager: "Sarah Johnson",
    email: "sarah@peopleflow.com",
    employees: 12,
    color: "purple",
  },
  {
    id: 3,
    name: "Design",
    description: "Product design and user experience",
    manager: "Olivia Rhye",
    email: "olivia@peopleflow.com",
    employees: 8,
    color: "pink",
  },
  {
    id: 4,
    name: "Marketing",
    description: "Brand, growth and communications",
    manager: "Demi Wilkinson",
    email: "demi@peopleflow.com",
    employees: 15,
    color: "orange",
  },
  {
    id: 5,
    name: "Finance",
    description: "Financial planning and accounting",
    manager: "Michael Foster",
    email: "michael@peopleflow.com",
    employees: 9,
    color: "green",
  },
  {
    id: 6,
    name: "Operations",
    description: "Business operations and administration",
    manager: "Phoenix Baker",
    email: "phoenix@peopleflow.com",
    employees: 11,
    color: "cyan",
  },
];

const STORAGE_KEY = "peopleflow_departments";

export const getDepartments = () => {
  const storedDepartments = localStorage.getItem(STORAGE_KEY);

  if (storedDepartments) {
    try {
      return JSON.parse(storedDepartments);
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
  return getDepartments().find(
    (department) => department.id === Number(id)
  );
};
