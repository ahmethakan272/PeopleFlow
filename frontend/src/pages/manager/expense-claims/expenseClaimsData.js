const STORAGE_KEY = "peopleflow_manager_expense_claims";

const initialExpenseClaims = [
  {
    id: "EXP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    category: "Travel",
    amount: 450,
    currency: "USD",
    expenseDate: "2026-12-20",
    submittedDate: "2026-12-21",
    reviewer: "Manager",
    status: "Pending",
    description: "Business trip transportation expenses.",
  },
  {
    id: "EXP-002",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    category: "Meals",
    amount: 85,
    currency: "USD",
    expenseDate: "2026-12-18",
    submittedDate: "2026-12-19",
    reviewer: "HR",
    status: "Approved",
    description: "Meal expenses during a business meeting.",
  },
  {
    id: "EXP-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Marketing",
    category: "Equipment",
    amount: 320,
    currency: "USD",
    expenseDate: "2026-12-22",
    submittedDate: "2026-12-23",
    reviewer: "Manager",
    status: "Pending",
    description: "Equipment purchased for marketing activities.",
  },
  {
    id: "EXP-004",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "HR",
    category: "Accommodation",
    amount: 600,
    currency: "USD",
    expenseDate: "2026-12-10",
    submittedDate: "2026-12-12",
    reviewer: "Manager",
    status: "Rejected",
    description: "Hotel accommodation expenses.",
  },
  {
    id: "EXP-005",
    employeeId: "EMP-005",
    employeeName: "James Anderson",
    department: "Engineering",
    category: "Transportation",
    amount: 120,
    currency: "USD",
    expenseDate: "2026-12-24",
    submittedDate: "2026-12-25",
    reviewer: "HR",
    status: "Pending",
    description: "Local transportation expenses for a client visit.",
  },
];

export const getExpenseClaims = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      return JSON.parse(stored);
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialExpenseClaims)
    );

    return initialExpenseClaims;
  } catch (error) {
    console.error("Expense claims could not be loaded:", error);
    return initialExpenseClaims;
  }
};

export const getExpenseClaimById = (id) => {
  return getExpenseClaims().find((claim) => claim.id === id);
};

export const getExpenseClaimStats = (claims) => ({
  total: claims.length,
  pending: claims.filter((claim) => claim.status === "Pending").length,
  approved: claims.filter((claim) => claim.status === "Approved").length,
  rejected: claims.filter((claim) => claim.status === "Rejected").length,
  totalAmount: claims.reduce((sum, claim) => sum + claim.amount, 0),
});