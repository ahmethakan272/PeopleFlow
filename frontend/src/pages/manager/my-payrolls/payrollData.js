const STORAGE_KEY = "peopleflow_manager_my_payroll";

const initialPayrolls = [
  {
    id: "PAY-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    position: "Software Developer",
    month: "December",
    year: 2026,
    baseSalary: 5000,
    bonuses: 500,
    deductions: 300,
    grossSalary: 5500,
    netSalary: 5200,
    paymentDate: "2026-12-28",
    status: "Paid",
  },
  {
    id: "PAY-002",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    position: "Financial Analyst",
    month: "December",
    year: 2026,
    baseSalary: 4500,
    bonuses: 300,
    deductions: 250,
    grossSalary: 4800,
    netSalary: 4550,
    paymentDate: "2026-12-28",
    status: "Paid",
  },
  {
    id: "PAY-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Marketing",
    position: "Marketing Specialist",
    month: "December",
    year: 2026,
    baseSalary: 4000,
    bonuses: 200,
    deductions: 200,
    grossSalary: 4200,
    netSalary: 4000,
    paymentDate: "2026-12-30",
    status: "Pending",
  },
  {
    id: "PAY-004",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "HR",
    position: "HR Specialist",
    month: "November",
    year: 2026,
    baseSalary: 4200,
    bonuses: 250,
    deductions: 200,
    grossSalary: 4450,
    netSalary: 4250,
    paymentDate: "2026-11-28",
    status: "Paid",
  },
];

export const getPayrolls = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPayrolls));
  return initialPayrolls;
};

export const getPayrollById = (id) => {
  return getPayrolls().find((payroll) => payroll.id === id);
};

export const getPayrollStats = () => {
  const payrolls = getPayrolls();

  return {
    total: payrolls.length,
    paid: payrolls.filter((item) => item.status === "Paid").length,
    pending: payrolls.filter((item) => item.status === "Pending").length,
    totalNetSalary: payrolls.reduce(
      (total, item) => total + item.netSalary,
      0
    ),
  };
};