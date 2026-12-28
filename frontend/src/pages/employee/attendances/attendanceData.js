const STORAGE_KEY = "peopleflow_employee_attendance";

const initialAttendances = [
  {
    id: "ATT-EMP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    date: "2026-12-28",
    checkIn: "09:00",
    checkOut: "18:00",
    workingHours: 8,
    status: "Present",
    notes: "Regular working day.",
  },
  {
    id: "ATT-EMP-002",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    date: "2026-12-27",
    checkIn: "09:20",
    checkOut: "18:00",
    workingHours: 7.7,
    status: "Late",
    notes: "Arrived 20 minutes late.",
  },
  {
    id: "ATT-EMP-003",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    date: "2026-12-26",
    checkIn: "09:00",
    checkOut: "18:00",
    workingHours: 8,
    status: "Present",
    notes: "Regular working day.",
  },
  {
    id: "ATT-EMP-004",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    date: "2026-12-25",
    checkIn: "-",
    checkOut: "-",
    workingHours: 0,
    status: "Absent",
    notes: "No attendance record.",
  },
  {
    id: "ATT-EMP-005",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    date: "2026-12-24",
    checkIn: "08:55",
    checkOut: "18:05",
    workingHours: 8.2,
    status: "Present",
    notes: "Regular working day.",
  },
];

export const getAttendances = () => {
  const storedAttendances = localStorage.getItem(STORAGE_KEY);

  if (storedAttendances) {
    return JSON.parse(storedAttendances);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAttendances));
  return initialAttendances;
};

export const saveAttendances = (attendances) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendances));
};

export const getAttendanceById = (id) => {
  return getAttendances().find((attendance) => attendance.id === id);
};

export const addAttendance = (attendance) => {
  const attendances = getAttendances();

  const newAttendance = {
    ...attendance,
    id: `ATT-EMP-${Date.now()}`,
    employeeId: "EMP-001",
    employeeName: "John Smith",
  };

  saveAttendances([newAttendance, ...attendances]);

  return newAttendance;
};

export const getAttendanceStats = () => {
  const attendances = getAttendances();

  return {
    total: attendances.length,
    present: attendances.filter((item) => item.status === "Present").length,
    late: attendances.filter((item) => item.status === "Late").length,
    absent: attendances.filter((item) => item.status === "Absent").length,
  };
};