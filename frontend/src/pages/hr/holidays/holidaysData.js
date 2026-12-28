
const STORAGE_KEY = "peopleflow_hr_holidays";

const initialHolidays = [
  {
    id: "HRH-001",
    name: "New Year's Day",
    date: "2027-01-01",
    endDate: "2027-01-01",
    type: "National",
    description: "New Year's Day public holiday.",
    isOfficial: true,
    status: "Active",
  },
  {
    id: "HRH-002",
    name: "National Sovereignty and Children's Day",
    date: "2027-04-23",
    endDate: "2027-04-23",
    type: "National",
    description: "A national public holiday in Türkiye.",
    isOfficial: true,
    status: "Active",
  },
  {
    id: "HRH-003",
    name: "Labour and Solidarity Day",
    date: "2027-05-01",
    endDate: "2027-05-01",
    type: "National",
    description: "Labour Day public holiday.",
    isOfficial: true,
    status: "Active",
  },
  {
    id: "HRH-004",
    name: "Company Summer Break",
    date: "2027-08-02",
    endDate: "2027-08-06",
    type: "Company",
    description: "Company-wide summer break.",
    isOfficial: false,
    status: "Active",
  },
];

export const getHolidays = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialHolidays));
    return initialHolidays;
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialHolidays));
    return initialHolidays;
  }
};

export const saveHolidays = (holidays) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holidays));
};

export const getHolidayById = (id) => {
  return getHolidays().find((holiday) => holiday.id === id);
};

export const addHoliday = (holiday) => {
  const holidays = getHolidays();

  const newHoliday = {
    ...holiday,
    id: `HRH-${Date.now()}`,
  };

  saveHolidays([...holidays, newHoliday]);
  return newHoliday;
};

export const updateHoliday = (id, updatedData) => {
  const holidays = getHolidays();

  const updatedHolidays = holidays.map((holiday) =>
    holiday.id === id
      ? { ...holiday, ...updatedData }
      : holiday
  );

  saveHolidays(updatedHolidays);
};

export const deleteHoliday = (id) => {
  const holidays = getHolidays();
  saveHolidays(holidays.filter((holiday) => holiday.id !== id));
};

export const formatHolidayDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
