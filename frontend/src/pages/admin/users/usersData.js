const initialUsers = [
  { id: 1, username: "admin", email: "admin@peopleflow.com", role: "ADMIN", status: "Active", created: "Jan 10, 2024" },
  { id: 2, username: "sarah.hr", email: "sarah@peopleflow.com", role: "HR", status: "Active", created: "Feb 14, 2024" },
  { id: 3, username: "john.manager", email: "john@peopleflow.com", role: "MANAGER", status: "Active", created: "Mar 02, 2024" },
  { id: 4, username: "olivia.rhye", email: "olivia@peopleflow.com", role: "EMPLOYEE", status: "Active", created: "Mar 18, 2024" },
  { id: 5, username: "michael.hr", email: "michael@peopleflow.com", role: "HR", status: "Inactive", created: "Apr 05, 2024" },
  { id: 6, username: "phoenix.baker", email: "phoenix@peopleflow.com", role: "EMPLOYEE", status: "Active", created: "May 22, 2024" },
  { id: 7, username: "david.manager", email: "david@peopleflow.com", role: "MANAGER", status: "Inactive", created: "Jun 11, 2024" },
  { id: 8, username: "lana.steiner", email: "lana@peopleflow.com", role: "EMPLOYEE", status: "Active", created: "Jul 09, 2024" },
];

const STORAGE_KEY = "peopleflow_users";

export const getUsers = () => {
  const storedUsers = localStorage.getItem(STORAGE_KEY);

  if (storedUsers) {
    try {
      return JSON.parse(storedUsers);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
  return initialUsers;
};

export const saveUsers = (users) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const getUserById = (id) => {
  return getUsers().find((user) => user.id === Number(id));
};