
const STORAGE_KEY = "peopleflow_hr_attendances";

const initialAttendances = [
  {
    id: "HRA-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    date: "2026-12-27",
    checkIn: "09:00",
    checkOut: "18:00",
    status: "Present",
    notes: "Regular working day",
  },
  {
    id: "HRA-002",
    employeeId: "EMP-002",
    employeeName: "Sarah Johnson",
    department: "Human Resources",
    date: "2026-12-27",
    checkIn: "09:15",
    checkOut: "18:00",
    status: "Late",
    notes: "Arrived 15 minutes late",
  },
  {
    id: "HRA-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Engineering",
    date: "2026-12-27",
    checkIn: "",
    checkOut: "",
    status: "Absent",
    notes: "Did not attend",
  },
  {
    id: "HRA-004",
    employeeId: "EMP-004",
    employeeName: "Emily Davis",
    department: "Finance",
    date: "2026-12-27",
    checkIn: "09:00",
    checkOut: "",
    status: "Present",
    notes: "Currently working",
  },
];

export const getAttendances = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : initialAttendances;
};

export const saveAttendances = (attendances) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendances));
};

export const getAttendanceById = (id) =>
  getAttendances().find((item) => item.id === id);

export const addAttendance = (attendance) => {
  const attendances = getAttendances();

  const newAttendance = {
    ...attendance,
    id: `HRA-${Date.now()}`,
  };

  saveAttendances([...attendances, newAttendance]);
  return newAttendance;
};

export const updateAttendance = (id, updatedData) => {
  const attendances = getAttendances().map((item) =>
    item.id === id ? { ...item, ...updatedData } : item
  );

  saveAttendances(attendances);
};

export const deleteAttendance = (id) => {
  const attendances = getAttendances().filter((item) => item.id !== id);
  saveAttendances(attendances);
};

export const calculateAttendanceHours = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;

  const [inHour, inMinute] = checkIn.split(":").map(Number);
  const [outHour, outMinute] = checkOut.split(":").map(Number);

  const start = inHour * 60 + inMinute;
  const end = outHour * 60 + outMinute;

  if (end <= start) return 0;

  return Number(((end - start) / 60).toFixed(2));
};

export const formatAttendanceHours = (hours) =>
  `${Number(hours || 0).toFixed(2)} hrs`;
