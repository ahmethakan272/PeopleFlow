const STORAGE_KEY = "peopleflow_assets";

const initialAssets = [
  {
    id: 1,
    name: "MacBook Pro 14",
    category: "Laptop",
    serialNumber: "PF-LT-001",
    brand: "Apple",
    model: "M3 Pro",
    assignedTo: "John Smith",
    status: "ASSIGNED",
    purchaseDate: "2025-02-12",
  },
  {
    id: 2,
    name: "Dell UltraSharp Monitor",
    category: "Monitor",
    serialNumber: "PF-MN-002",
    brand: "Dell",
    model: "U2723QE",
    assignedTo: "Sarah Johnson",
    status: "ASSIGNED",
    purchaseDate: "2025-01-20",
  },
  {
    id: 3,
    name: "iPhone 15",
    category: "Phone",
    serialNumber: "PF-PH-003",
    brand: "Apple",
    model: "iPhone 15",
    assignedTo: "-",
    status: "AVAILABLE",
    purchaseDate: "2025-03-05",
  },
  {
    id: 4,
    name: "HP EliteBook",
    category: "Laptop",
    serialNumber: "PF-LT-004",
    brand: "HP",
    model: "840 G10",
    assignedTo: "Michael Brown",
    status: "MAINTENANCE",
    purchaseDate: "2024-11-15",
  },
  {
    id: 5,
    name: "Logitech Keyboard",
    category: "Accessory",
    serialNumber: "PF-AC-005",
    brand: "Logitech",
    model: "MX Keys",
    assignedTo: "-",
    status: "AVAILABLE",
    purchaseDate: "2025-04-10",
  },
];

export function getAssets() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialAssets;
  } catch {
    return initialAssets;
  }
}

export function saveAssets(assets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
}

export function getAssetById(id) {
  return getAssets().find((asset) => String(asset.id) === String(id));
}

export function getNextAssetId() {
  const assets = getAssets();
  return assets.length
    ? Math.max(...assets.map((asset) => Number(asset.id))) + 1
    : 1;
}

export const assetCategories = [
  "Laptop",
  "Monitor",
  "Phone",
  "Accessory",
];

export const assetStatuses = [
  { value: "AVAILABLE", label: "Available" },
  { value: "ASSIGNED", label: "Assigned" },
  { value: "MAINTENANCE", label: "Maintenance" },
];

export function getAssetStatusLabel(status) {
  return assetStatuses.find((item) => item.value === status)?.label || status;
}