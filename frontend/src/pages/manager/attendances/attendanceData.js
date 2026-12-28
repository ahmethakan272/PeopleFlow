const STORAGE_KEY = "peopleflow_manager_attendances";

const initialAttendances = [
  {
    id: "ATT-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    date: "2026-12-27",
    checkIn: "08:55",
    checkOut: "17:10",
    workHours: 8.25,
    status: "Present",
  },
  {
    id: "ATT-002",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    date: "2026-12-27",
    checkIn: "09:10",
    checkOut: "17:00",
    workHours: 7.83,
    status: "Late",
  },
  {
    id: "ATT-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Marketing",
    date: "2026-12-27",
    checkIn: null,
    checkOut: null,
    workHours: 0,
    status: "Absent",
  },
  {
    id: "ATT-004",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "HR",
    date: "2026-12-27",
    checkIn: "08:45",
    checkOut: "17:05",
    workHours: 8.33,
    status: "Present",
  },
  {
    id: "ATT-005",
    employeeId: "EMP-005",
    employeeName: "James Anderson",
    department: "Engineering",
    date: "2026-12-27",
    checkIn: "09:00",
    checkOut: null,
    workHours: 0,
    status: "Present",
  },
];

export const getAttendances = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      return JSON.parse(stored);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAttendances));
    return initialAttendances;
  } catch (error) {
    console.error("Error loading attendances:", error);
    return initialAttendances;
  }
};

export const getAttendanceById = (id) => {
  return getAttendances().find((attendance) => attendance.id === id);
};

export const getAttendanceStats = (attendances) => ({
  total: attendances.length,
  present: attendances.filter((item) => item.status === "Present").length,
  late: attendances.filter((item) => item.status === "Late").length,
  absent: attendances.filter((item) => item.status === "Absent").length,
});