const STORAGE_KEY = "peopleflow_employee_expenses";

const initialExpenses = [
  {
    id: "EXP-EMP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    category: "Transportation",
    amount: 45.50,
    date: "2026-12-20",
    description: "Taxi fare for business meeting",
    status: "Pending",
    submittedAt: "2026-12-21",
  },
  {
    id: "EXP-EMP-002",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    category: "Meals",
    amount: 32.00,
    date: "2026-12-18",
    description: "Lunch during business trip",
    status: "Approved",
    submittedAt: "2026-12-19",
  },
];

export const getExpenses = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialExpenses));
  return initialExpenses;
};

export const saveExpenses = (expenses) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const addExpense = (expense) => {
  const expenses = getExpenses();

  const newExpense = {
    ...expense,
    id: `EXP-EMP-${Date.now()}`,
    employeeId: "EMP-001",
    employeeName: "John Smith",
    status: "Pending",
    submittedAt: new Date().toISOString().split("T")[0],
  };

  const updatedExpenses = [newExpense, ...expenses];
  saveExpenses(updatedExpenses);

  return newExpense;
};

export const getExpenseById = (id) => {
  return getExpenses().find((expense) => expense.id === id);
};

export const getExpenseStats = () => {
  const expenses = getExpenses();

  return {
    total: expenses.length,
    pending: expenses.filter((expense) => expense.status === "Pending").length,
    approved: expenses.filter((expense) => expense.status === "Approved").length,
    rejected: expenses.filter((expense) => expense.status === "Rejected").length,
    totalAmount: expenses.reduce(
      (sum, expense) => sum + Number(expense.amount || 0),
      0
    ),
  };
};