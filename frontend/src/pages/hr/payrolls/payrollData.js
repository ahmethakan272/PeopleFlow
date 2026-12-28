
const STORAGE_KEY = "peopleflow_hr_payrolls";

const initialPayrolls = [
  {
    id: "HRP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    position: "Frontend Developer",
    payPeriod: "December 2026",
    baseSalary: 65000,
    bonus: 5000,
    deductions: 2500,
    netSalary: 67500,
    paymentDate: "2026-12-31",
    paymentMethod: "Bank Transfer",
    status: "Paid",
    notes: "Monthly salary payment",
  },
  {
    id: "HRP-002",
    employeeId: "EMP-002",
    employeeName: "Sarah Johnson",
    department: "Human Resources",
    position: "HR Specialist",
    payPeriod: "December 2026",
    baseSalary: 48000,
    bonus: 2000,
    deductions: 1500,
    netSalary: 48500,
    paymentDate: "2026-12-31",
    paymentMethod: "Bank Transfer",
    status: "Pending",
    notes: "",
  },
  {
    id: "HRP-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Engineering",
    position: "Software Engineer",
    payPeriod: "December 2026",
    baseSalary: 72000,
    bonus: 7000,
    deductions: 3000,
    netSalary: 76000,
    paymentDate: "2026-12-31",
    paymentMethod: "Bank Transfer",
    status: "Processing",
    notes: "Performance bonus included",
  },
  {
    id: "HRP-004",
    employeeId: "EMP-004",
    employeeName: "Emily Davis",
    department: "Finance",
    position: "Financial Analyst",
    payPeriod: "December 2026",
    baseSalary: 55000,
    bonus: 3000,
    deductions: 2000,
    netSalary: 56000,
    paymentDate: "2026-12-31",
    paymentMethod: "Cash",
    status: "Paid",
    notes: "",
  },
];

export const getPayrolls = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : initialPayrolls;
};

export const savePayrolls = (payrolls) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payrolls));
};

export const getPayrollById = (id) =>
  getPayrolls().find((payroll) => payroll.id === id);

export const addPayroll = (payroll) => {
  const payrolls = getPayrolls();

  const newPayroll = {
    ...payroll,
    id: `HRP-${Date.now()}`,
  };

  savePayrolls([...payrolls, newPayroll]);
  return newPayroll;
};

export const updatePayroll = (id, updatedData) => {
  const payrolls = getPayrolls().map((payroll) =>
    payroll.id === id ? { ...payroll, ...updatedData } : payroll
  );

  savePayrolls(payrolls);
};

export const deletePayroll = (id) => {
  const payrolls = getPayrolls().filter((payroll) => payroll.id !== id);
  savePayrolls(payrolls);
};

export const calculateNetSalary = (baseSalary, bonus, deductions) => {
  return Number(baseSalary) + Number(bonus) - Number(deductions);
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(amount || 0);
};
