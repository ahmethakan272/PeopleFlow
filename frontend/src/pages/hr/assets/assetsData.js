const STORAGE_KEY = "peopleflow_hr_assets";

const initialAssets = [
  {
    id: "HRA-001",
    assetName: "MacBook Pro 16",
    serialNumber: "MBP-2026-001",
    category: "Laptop",
    brand: "Apple",
    purchaseDate: "2026-01-15",
    purchasePrice: 85000,
    condition: "Excellent",
    status: "Assigned",
    assignedTo: "John Smith",
    employeeId: "EMP-001",
    assignedDate: "2026-02-01",
    location: "Technology Office",
    notes: "Development laptop",
  },
  {
    id: "HRA-002",
    assetName: "Dell UltraSharp Monitor",
    serialNumber: "DELL-MON-002",
    category: "Monitor",
    brand: "Dell",
    purchaseDate: "2026-03-10",
    purchasePrice: 18000,
    condition: "Good",
    status: "Assigned",
    assignedTo: "Sarah Johnson",
    employeeId: "EMP-002",
    assignedDate: "2026-03-15",
    location: "HR Office",
    notes: "",
  },
  {
    id: "HRA-003",
    assetName: "Logitech MX Keys",
    serialNumber: "LOG-KB-003",
    category: "Keyboard",
    brand: "Logitech",
    purchaseDate: "2026-04-20",
    purchasePrice: 4500,
    condition: "Good",
    status: "Available",
    assignedTo: "",
    employeeId: "",
    assignedDate: "",
    location: "IT Storage",
    notes: "Ready for assignment",
  },
  {
    id: "HRA-004",
    assetName: "iPhone 15",
    serialNumber: "IPH-2026-004",
    category: "Mobile Phone",
    brand: "Apple",
    purchaseDate: "2025-11-05",
    purchasePrice: 52000,
    condition: "Fair",
    status: "Maintenance",
    assignedTo: "",
    employeeId: "",
    assignedDate: "",
    location: "IT Department",
    notes: "Screen inspection required",
  },
];

export const getAssets = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAssets));
  return initialAssets;
};

export const saveAssets = (assets) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
};

export const getAssetById = (id) => {
  return getAssets().find((asset) => asset.id === id);
};

export const addAsset = (asset) => {
  const assets = getAssets();

  const newAsset = {
    ...asset,
    id: `HRA-${Date.now()}`,
  };

  saveAssets([...assets, newAsset]);
  return newAsset;
};

export const updateAsset = (id, updatedData) => {
  const assets = getAssets();

  const updatedAssets = assets.map((asset) =>
    asset.id === id ? { ...asset, ...updatedData } : asset
  );

  saveAssets(updatedAssets);
};

export const deleteAsset = (id) => {
  const assets = getAssets();
  saveAssets(assets.filter((asset) => asset.id !== id));
};

export const formatAssetCurrency = (amount) => {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
};