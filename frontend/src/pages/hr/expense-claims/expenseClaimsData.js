const STORAGE_KEY = "peopleflow_expense_claims";

const initialClaims = [
  {
    id: 1,
    employee: "John Smith",
    department: "Engineering",
    category: "Travel",
    description: "Client meeting transportation",
    amount: 125.5,
    expenseDate: "2025-04-12",
    status: "PENDING",
    reviewer: "Sarah Johnson",
  },
  {
    id: 2,
    employee: "Sarah Johnson",
    department: "Human Resources",
    category: "Meals",
    description: "Team lunch",
    amount: 85,
    expenseDate: "2025-04-10",
    status: "APPROVED",
    reviewer: "Admin",
  },
  {
    id: 3,
    employee: "Michael Brown",
    department: "Finance",
    category: "Equipment",
    description: "Office accessories",
    amount: 210.75,
    expenseDate: "2025-04-08",
    status: "REJECTED",
    reviewer: "Sarah Johnson",
  },
  {
    id: 4,
    employee: "Emily Davis",
    department: "Marketing",
    category: "Travel",
    description: "Business trip expenses",
    amount: 340,
    expenseDate: "2025-04-05",
    status: "PENDING",
    reviewer: "Admin",
  },
  {
    id: 5,
    employee: "David Wilson",
    department: "Engineering",
    category: "Other",
    description: "Work-related supplies",
    amount: 45.9,
    expenseDate: "2025-04-02",
    status: "APPROVED",
    reviewer: "Sarah Johnson",
  },
];

export function getExpenseClaims() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialClaims));
    return initialClaims;
  }

  try {
    return JSON.parse(saved);
  } catch {
    return initialClaims;
  }
}

export function saveExpenseClaims(claims) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
}

export function getExpenseClaimById(id) {
  return getExpenseClaims().find(
    (claim) => String(claim.id) === String(id)
  );
}

export function formatExpenseAmount(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(amount || 0));
}

export function getExpenseStatusLabel(status) {
  const labels = {
    PENDING: "Pending",
    APPROVED: "Approved",
    REJECTED: "Rejected",
  };

  return labels[status] || status;
}