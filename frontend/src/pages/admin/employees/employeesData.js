
const initialEmployees = [
  { id: 1, name: "Olivia Rhye", email: "olivia@peopleflow.com", position: "Product Designer", department: "Design", status: "Active", joined: "Jan 12, 2023" },
  { id: 2, name: "Phoenix Baker", email: "phoenix@peopleflow.com", position: "Software Engineer", department: "Engineering", status: "Active", joined: "Mar 08, 2022" },
  { id: 3, name: "Lana Steiner", email: "lana@peopleflow.com", position: "HR Specialist", department: "Human Resources", status: "Active", joined: "Jun 21, 2023" },
  { id: 4, name: "Demi Wilkinson", email: "demi@peopleflow.com", position: "Marketing Manager", department: "Marketing", status: "Inactive", joined: "Feb 15, 2021" },
  { id: 5, name: "Candice Wu", email: "candice@peopleflow.com", position: "UX Researcher", department: "Design", status: "Active", joined: "Aug 10, 2022" },
  { id: 6, name: "Natali Craig", email: "natali@peopleflow.com", position: "Financial Analyst", department: "Finance", status: "Active", joined: "Nov 03, 2023" },
  { id: 7, name: "Drew Cano", email: "drew@peopleflow.com", position: "Backend Developer", department: "Engineering", status: "Inactive", joined: "Apr 19, 2020" },
  { id: 8, name: "Andi Lane", email: "andi@peopleflow.com", position: "Recruitment Specialist", department: "Human Resources", status: "Active", joined: "Sep 05, 2023" },
  { id: 9, name: "Kate Morrison", email: "kate@peopleflow.com", position: "Accountant", department: "Finance", status: "Active", joined: "Dec 11, 2022" },
];

const STORAGE_KEY = "peopleflow_employees";

export function getEmployees() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      return JSON.parse(saved);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
  } catch (error) {
    console.error("Could not load employees:", error);
  }

  return initialEmployees;
}

export function saveEmployees(employees) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

export function getEmployeeById(id) {
  return getEmployees().find((employee) => employee.id === Number(id));
}
