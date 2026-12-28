
const initialHolidays = [
  {
    id: 1,
    name: "New Year's Day",
    startDate: "2027-01-01",
    endDate: "2027-01-01",
    officialHoliday: true,
    active: true,
    description: "New Year public holiday.",
  },
  {
    id: 2,
    name: "National Sovereignty and Children's Day",
    startDate: "2027-04-23",
    endDate: "2027-04-23",
    officialHoliday: true,
    active: true,
    description: "National public holiday.",
  },
  {
    id: 3,
    name: "Labour and Solidarity Day",
    startDate: "2027-05-01",
    endDate: "2027-05-01",
    officialHoliday: true,
    active: true,
    description: "International Workers' Day.",
  },
  {
    id: 4,
    name: "Company Summer Break",
    startDate: "2027-07-12",
    endDate: "2027-07-16",
    officialHoliday: false,
    active: true,
    description: "Company-wide summer break.",
  },
  {
    id: 5,
    name: "Republic Day",
    startDate: "2027-10-29",
    endDate: "2027-10-29",
    officialHoliday: true,
    active: true,
    description: "Republic Day celebration.",
  },
];

const STORAGE_KEY = "peopleflow_holidays";

export function getHolidays() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialHolidays));
  return initialHolidays;
}

export function saveHolidays(holidays) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holidays));
}

export function getHolidayById(id) {
  return getHolidays().find(
    (holiday) => String(holiday.id) === String(id)
  );
}

export function getNextHolidayId() {
  const holidays = getHolidays();

  return holidays.length
    ? Math.max(...holidays.map((holiday) => Number(holiday.id) || 0)) + 1
    : 1;
}

export function formatHolidayDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
