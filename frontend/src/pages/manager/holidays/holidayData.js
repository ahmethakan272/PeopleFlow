const STORAGE_KEY = "peopleflow_manager_holidays";

const initialHolidays = [
  {
    id: "HOL-001",
    name: "New Year's Day",
    date: "2027-01-01",
    endDate: "2027-01-01",
    type: "National",
    isOfficial: true,
    status: "Active",
    description: "New Year's Day national holiday.",
  },
  {
    id: "HOL-002",
    name: "National Sovereignty and Children's Day",
    date: "2027-04-23",
    endDate: "2027-04-23",
    type: "National",
    isOfficial: true,
    status: "Active",
    description: "National holiday celebrated on April 23.",
  },
  {
    id: "HOL-003",
    name: "Labour and Solidarity Day",
    date: "2027-05-01",
    endDate: "2027-05-01",
    type: "National",
    isOfficial: true,
    status: "Active",
    description: "Labour Day national holiday.",
  },
  {
    id: "HOL-004",
    name: "Company Summer Break",
    date: "2027-07-12",
    endDate: "2027-07-16",
    type: "Company",
    isOfficial: false,
    status: "Active",
    description: "Company-wide summer break.",
  },
  {
    id: "HOL-005",
    name: "Republic Day",
    date: "2027-10-29",
    endDate: "2027-10-29",
    type: "National",
    isOfficial: true,
    status: "Active",
    description: "Republic Day national holiday.",
  },
];

export const getHolidays = () => {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (storedData) {
    return JSON.parse(storedData);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialHolidays));
  return initialHolidays;
};

export const getHolidayById = (id) => {
  return getHolidays().find((holiday) => holiday.id === id);
};

export const getHolidayStats = () => {
  const holidays = getHolidays();

  return {
    total: holidays.length,
    national: holidays.filter((holiday) => holiday.type === "National").length,
    company: holidays.filter((holiday) => holiday.type === "Company").length,
    official: holidays.filter((holiday) => holiday.isOfficial).length,
    active: holidays.filter((holiday) => holiday.status === "Active").length,
  };
};