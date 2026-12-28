
const STORAGE_KEY = "peopleflow_hr_expense_claims";

const initialExpenseClaims = [
  {
    id: "HREXP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    category: "Travel",
    description: "Business trip transportation expenses",
    amount: 450,
    expenseDate: "2026-12-10",
    submittedDate: "2026-12-11",
    reviewer: "Sarah Johnson",
    status: "Pending",
    paymentDate: "",
    notes: "Transportation and taxi expenses."
  },
  {
    id: "HREXP-002",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    category: "Meals",
    description: "Client meeting lunch",
    amount: 180,
    expenseDate: "2026-12-08",
    submittedDate: "2026-12-09",
    reviewer: "David Wilson",
    status: "Approved",
    paymentDate: "",
    notes: "Lunch with a business client."
  },
  {
    id: "HREXP-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Engineering",
    category: "Equipment",
    description: "Computer accessories",
    amount: 320,
    expenseDate: "2026-12-05",
    submittedDate: "2026-12-06",
    reviewer: "Sarah Johnson",
    status: "Reimbursed",
    paymentDate: "2026-12-15",
    notes: "Keyboard and mouse purchase."
  },
  {
    id: "HREXP-004",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "Marketing",
    category: "Accommodation",
    description: "Hotel accommodation",
    amount: 900,
    expenseDate: "2026-12-01",
    submittedDate: "2026-12-02",
    reviewer: "Sarah Johnson",
    status: "Rejected",
    paymentDate: "",
    notes: "Expense exceeded the approved limit."
  }
];

export const getExpenseClaims = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialExpenseClaims));
    return initialExpenseClaims;
  }

  return JSON.parse(stored);
};

export const saveExpenseClaims = (claims) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
};

export const getExpenseClaimById = (id) => {
  return getExpenseClaims().find((claim) => claim.id === id);
};

export const addExpenseClaim = (claim) => {
  const claims = getExpenseClaims();

  const newClaim = {
    ...claim,
    id: `HREXP-${Date.now()}`
  };

  saveExpenseClaims([...claims, newClaim]);
  return newClaim;
};

export const updateExpenseClaim = (id, updatedData) => {
  const claims = getExpenseClaims();

  const updatedClaims = claims.map((claim) =>
    claim.id === id ? { ...claim, ...updatedData } : claim
  );

  saveExpenseClaims(updatedClaims);
};

export const deleteExpenseClaim = (id) => {
  const claims = getExpenseClaims();
  saveExpenseClaims(claims.filter((claim) => claim.id !== id));
};

export const formatExpenseCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(Number(amount) || 0);
};
