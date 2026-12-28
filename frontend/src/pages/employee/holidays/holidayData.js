const STORAGE_KEY = "peopleflow_employee_holidays";

const initialHolidays = [
  {
    id: "HOL-001",
    name: "New Year's Day",
    date: "2027-01-01",
    type: "National Holiday",
    description: "New Year's Day celebration.",
    isOfficial: true,
  },
  {
    id: "HOL-002",
    name: "National Sovereignty and Children's Day",
    date: "2027-04-23",
    type: "National Holiday",
    description: "A national holiday celebrated in Türkiye.",
    isOfficial: true,
  },
  {
    id: "HOL-003",
    name: "Labour and Solidarity Day",
    date: "2027-05-01",
    type: "National Holiday",
    description: "A day celebrating workers and labour.",
    isOfficial: true,
  },
  {
    id: "HOL-004",
    name: "Youth and Sports Day",
    date: "2027-05-19",
    type: "National Holiday",
    description: "Commemorates Atatürk and celebrates youth and sports.",
    isOfficial: true,
  },
  {
    id: "HOL-005",
    name: "Democracy and National Unity Day",
    date: "2027-07-15",
    type: "National Holiday",
    description: "A national day of remembrance.",
    isOfficial: true,
  },
];

export const getHolidays = () => {
  const storedHolidays = localStorage.getItem(STORAGE_KEY);

  if (storedHolidays) {
    return JSON.parse(storedHolidays);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialHolidays));
  return initialHolidays;
};

export const saveHolidays = (holidays) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holidays));
};

export const getHolidayById = (id) => {
  return getHolidays().find((holiday) => holiday.id === id);
};

export const getHolidayStats = () => {
  const holidays = getHolidays();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = holidays.filter(
    (holiday) => new Date(`${holiday.date}T00:00:00`) >= today
  );

  return {
    total: holidays.length,
    upcoming: upcoming.length,
    official: holidays.filter((holiday) => holiday.isOfficial).length,
  };
};