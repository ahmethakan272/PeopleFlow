const STORAGE_KEY = "peopleflow_employee_payrolls";

const initialPayrolls = [
  {
    id: "PAY-EMP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    month: "December",
    year: 2026,
    basicSalary: 4500,
    allowances: 500,
    deductions: 250,
    netSalary: 4750,
    paymentDate: "2026-12-28",
    status: "Paid",
  },
  {
    id: "PAY-EMP-002",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    month: "November",
    year: 2026,
    basicSalary: 4500,
    allowances: 400,
    deductions: 300,
    netSalary: 4600,
    paymentDate: "2026-11-28",
    status: "Paid",
  },
  {
    id: "PAY-EMP-003",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    month: "October",
    year: 2026,
    basicSalary: 4500,
    allowances: 350,
    deductions: 250,
    netSalary: 4600,
    paymentDate: "2026-10-28",
    status: "Paid",
  },
];

export const getPayrolls = () => {
  const storedPayrolls = localStorage.getItem(STORAGE_KEY);

  if (storedPayrolls) {
    return JSON.parse(storedPayrolls);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPayrolls));
  return initialPayrolls;
};

export const savePayrolls = (payrolls) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payrolls));
};

export const getPayrollById = (id) => {
  return getPayrolls().find((payroll) => payroll.id === id);
};

export const getPayrollStats = () => {
  const payrolls = getPayrolls();

  return {
    totalPayments: payrolls.length,
    totalNetSalary: payrolls.reduce(
      (total, payroll) => total + payroll.netSalary,
      0
    ),
    paidPayments: payrolls.filter(
      (payroll) => payroll.status === "Paid"
    ).length,
    pendingPayments: payrolls.filter(
      (payroll) => payroll.status === "Pending"
    ).length,
  };
};