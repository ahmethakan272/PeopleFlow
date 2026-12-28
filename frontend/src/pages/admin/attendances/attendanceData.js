
const STORAGE_KEY = "peopleflow_attendances";

const initialRecords = [
  {
    id: 1,
    employee: "John Smith",
    email: "john.smith@peopleflow.com",
    department: "Engineering",
    workDate: "2026-12-26",
    checkIn: "08:45",
    checkOut: "17:30",
    hours: "8h 45m",
    status: "PRESENT",
  },
  {
    id: 2,
    employee: "Sarah Johnson",
    email: "sarah.johnson@peopleflow.com",
    department: "Human Resources",
    workDate: "2026-12-26",
    checkIn: "09:25",
    checkOut: "17:30",
    hours: "8h 05m",
    status: "LATE",
  },
  {
    id: 3,
    employee: "Michael Brown",
    email: "michael.brown@peopleflow.com",
    department: "Finance",
    workDate: "2026-12-26",
    checkIn: "-",
    checkOut: "-",
    hours: "-",
    status: "ABSENT",
  },
  {
    id: 4,
    employee: "Emily Davis",
    email: "emily.davis@peopleflow.com",
    department: "Marketing",
    workDate: "2026-12-26",
    checkIn: "08:50",
    checkOut: "13:00",
    hours: "4h 10m",
    status: "HALF_DAY",
  },
  {
    id: 5,
    employee: "David Wilson",
    email: "david.wilson@peopleflow.com",
    department: "Engineering",
    workDate: "2026-12-25",
    checkIn: "08:40",
    checkOut: "17:35",
    hours: "8h 55m",
    status: "PRESENT",
  },
  {
    id: 6,
    employee: "Olivia Martinez",
    email: "olivia.martinez@peopleflow.com",
    department: "Sales",
    workDate: "2026-12-25",
    checkIn: "09:20",
    checkOut: "17:00",
    hours: "7h 40m",
    status: "LATE",
  },
];

export function getAttendances() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored !== null) {
      return JSON.parse(stored);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRecords));
    return initialRecords;
  } catch (error) {
    console.error("Could not load attendance records:", error);
    return initialRecords;
  }
}

export function saveAttendances(records) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error("Could not save attendance records:", error);
  }
}

export function getAttendanceById(id) {
  return getAttendances().find(
    (record) => String(record.id) === String(id)
  );
}

export function getNextAttendanceId() {
  const records = getAttendances();

  return records.length
    ? Math.max(...records.map((record) => Number(record.id) || 0)) + 1
    : 1;
}

export function calculateAttendanceHours(checkIn, checkOut) {
  if (!checkIn || !checkOut) return "-";

  const [inHour, inMinute] = checkIn.split(":").map(Number);
  const [outHour, outMinute] = checkOut.split(":").map(Number);

  const totalMinutes =
    outHour * 60 + outMinute - (inHour * 60 + inMinute);

  if (totalMinutes <= 0) return "-";

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${hours}h ${minutes}m`;
}

export function calculateHours(checkIn, checkOut) {
  return calculateAttendanceHours(checkIn, checkOut);
}
