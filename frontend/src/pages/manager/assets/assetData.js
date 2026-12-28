const STORAGE_KEY = "peopleflow_manager_assets";

const initialAssets = [
  {
    id: "AST-001",
    name: "MacBook Pro 14",
    category: "Laptop",
    serialNumber: "MBP-2026-001",
    brand: "Apple",
    model: "MacBook Pro M3",
    assignedTo: "John Smith",
    employeeId: "EMP-001",
    department: "Engineering",
    assignedBy: "HR",
    assignedDate: "2026-12-01",
    status: "Assigned",
    condition: "Good",
    description: "Software development için kullanılan şirket laptopu.",
  },
  {
    id: "AST-002",
    name: "Dell Monitor 27",
    category: "Monitor",
    serialNumber: "DELL-MON-002",
    brand: "Dell",
    model: "UltraSharp 27",
    assignedTo: "Emily Davis",
    employeeId: "EMP-002",
    department: "Finance",
    assignedBy: "HR",
    assignedDate: "2026-11-20",
    status: "Assigned",
    condition: "Good",
    description: "Finans departmanı için ikinci ekran.",
  },
  {
    id: "AST-003",
    name: "Logitech MX Keys",
    category: "Keyboard",
    serialNumber: "LOG-KB-003",
    brand: "Logitech",
    model: "MX Keys",
    assignedTo: "Michael Brown",
    employeeId: "EMP-003",
    department: "Marketing",
    assignedBy: "Manager",
    assignedDate: "2026-12-05",
    status: "Assigned",
    condition: "Excellent",
    description: "Kablosuz klavye.",
  },
  {
    id: "AST-004",
    name: "HP Laptop",
    category: "Laptop",
    serialNumber: "HP-LAP-004",
    brand: "HP",
    model: "EliteBook 840",
    assignedTo: "David Wilson",
    employeeId: "EMP-004",
    department: "HR",
    assignedBy: "HR",
    assignedDate: "2026-10-15",
    status: "Maintenance",
    condition: "Needs Repair",
    description: "Bakım ve teknik kontrol bekliyor.",
  },
  {
    id: "AST-005",
    name: "Samsung Monitor",
    category: "Monitor",
    serialNumber: "SAM-MON-005",
    brand: "Samsung",
    model: "ViewFinity S6",
    assignedTo: null,
    employeeId: null,
    department: "Engineering",
    assignedBy: "HR",
    assignedDate: null,
    status: "Available",
    condition: "Excellent",
    description: "Henüz herhangi bir çalışana atanmamış monitör.",
  },
];

export const getAssets = () => {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (storedData) {
    return JSON.parse(storedData);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAssets));
  return initialAssets;
};

export const getAssetById = (id) => {
  return getAssets().find((asset) => asset.id === id);
};

export const getAssetStats = () => {
  const assets = getAssets();

  return {
    total: assets.length,
    assigned: assets.filter((asset) => asset.status === "Assigned").length,
    available: assets.filter((asset) => asset.status === "Available").length,
    maintenance: assets.filter((asset) => asset.status === "Maintenance").length,
  };
};