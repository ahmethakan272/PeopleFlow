
const STORAGE_KEY = "peopleflow_manager_my_team";

const initialTeamMembers = [
  {
    id: "EMP-001",
    employeeNumber: "PF-1001",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@peopleflow.com",
    phone: "+90 555 111 2233",
    department: "Engineering",
    position: "Frontend Developer",
    employmentStatus: "Active",
    hireDate: "2023-04-15",
    manager: "Sarah Johnson",
    location: "Head Office",
  },
  {
    id: "EMP-002",
    employeeNumber: "PF-1002",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.davis@peopleflow.com",
    phone: "+90 555 222 3344",
    department: "Finance",
    position: "Financial Analyst",
    employmentStatus: "Active",
    hireDate: "2022-08-10",
    manager: "Sarah Johnson",
    location: "Head Office",
  },
  {
    id: "EMP-003",
    employeeNumber: "PF-1003",
    firstName: "Michael",
    lastName: "Brown",
    email: "michael.brown@peopleflow.com",
    phone: "+90 555 333 4455",
    department: "Engineering",
    position: "Software Engineer",
    employmentStatus: "Active",
    hireDate: "2024-01-20",
    manager: "Sarah Johnson",
    location: "Technology Office",
  },
  {
    id: "EMP-004",
    employeeNumber: "PF-1004",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@peopleflow.com",
    phone: "+90 555 444 5566",
    department: "Marketing",
    position: "Marketing Specialist",
    employmentStatus: "On Leave",
    hireDate: "2023-09-05",
    manager: "Sarah Johnson",
    location: "Marketing Office",
  },
  {
    id: "EMP-005",
    employeeNumber: "PF-1005",
    firstName: "James",
    lastName: "Anderson",
    email: "james.anderson@peopleflow.com",
    phone: "+90 555 555 6677",
    department: "Engineering",
    position: "Backend Developer",
    employmentStatus: "Active",
    hireDate: "2024-06-12",
    manager: "Sarah Johnson",
    location: "Technology Office",
  },
];

export const getTeamMembers = () => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (storedData) {
      return JSON.parse(storedData);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTeamMembers));
    return initialTeamMembers;
  } catch (error) {
    console.error("Team members could not be loaded:", error);
    return initialTeamMembers;
  }
};

export const saveTeamMembers = (members) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
};

export const getTeamMemberById = (id) => {
  return getTeamMembers().find((member) => member.id === id);
};

export const getTeamDepartments = () => {
  return [
    ...new Set(getTeamMembers().map((member) => member.department)),
  ];
};
