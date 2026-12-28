
const STORAGE_KEY = "peopleflow_payrolls";

const initialPayrolls = [
  {
    id: 1,
    employee: "Emily Johnson",
    email: "emily.johnson@peopleflow.com",
    department: "Human Resources",
    month: 12,
    year: 2026,
    baseSalary: 5200,
    bonus: 500,
    deductions: 300,
    netSalary: 5400,
    status: "PAID",
  },
  {
    id: 2,
    employee: "Michael Smith",
    email: "michael.smith@peopleflow.com",
    department: "Engineering",
    month: 12,
    year: 2026,
    baseSalary: 6800,
    bonus: 800,
    deductions: 450,
    netSalary: 7150,
    status: "PENDING",
  },
  {
    id: 3,
    employee: "Sophia Williams",
    email: "sophia.williams@peopleflow.com",
    department: "Finance",
    month: 12,
    year: 2026,
    baseSalary: 5900,
    bonus: 400,
    deductions: 350,
    netSalary: 5950,
    status: "PAID",
  },
  {
    id: 4,
    employee: "James Brown",
    email: "james.brown@peopleflow.com",
    department: "Marketing",
    month: 11,
    year: 2026,
    baseSalary: 4800,
    bonus: 250,
    deductions: 200,
    netSalary: 4850,
    status: "PAID",
  },
  {
    id: 5,
    employee: "Olivia Davis",
    email: "olivia.davis@peopleflow.com",
    department: "Engineering",
    month: 11,
    year: 2026,
    baseSalary: 7200,
    bonus: 900,
    deductions: 500,
    netSalary: 7600,
    status: "PENDING",
  },
  {
    id: 6,
    employee: "William Miller",
    email: "william.miller@peopleflow.com",
    department: "Sales",
    month: 12,
    year: 2026,
    baseSalary: 4500,
    bonus: 600,
    deductions: 250,
    netSalary: 4850,
    status: "PENDING",
  },
  {
    id: 7,
    employee: "Isabella Wilson",
    email: "isabella.wilson@peopleflow.com",
    department: "Human Resources",
    month: 10,
    year: 2026,
    baseSalary: 5100,
    bonus: 300,
    deductions: 280,
    netSalary: 5120,
    status: "PAID",
  },
];

export function getPayrolls() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (storedData !== null) {
      const parsedData = JSON.parse(storedData);
      return Array.isArray(parsedData) ? parsedData : initialPayrolls;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPayrolls));
    return initialPayrolls;
  } catch (error) {
    console.error("Error loading payroll records:", error);
    return initialPayrolls;
  }
}

export function savePayrolls(payrolls) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payrolls));
}

export function getPayrollById(id) {
  return getPayrolls().find(
    (payroll) => String(payroll.id) === String(id)
  );
}

export function getNextPayrollId() {
  const payrolls = getPayrolls();

  return Math.max(0, ...payrolls.map((payroll) => Number(payroll.id) || 0)) + 1;
}

export function calculateNetSalary(baseSalary, bonus, deductions) {
  return (
    Number(baseSalary || 0) +
    Number(bonus || 0) -
    Number(deductions || 0)
  );
}
