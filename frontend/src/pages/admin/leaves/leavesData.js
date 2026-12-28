
const initialRequests = [
  {
    id: 1,
    employee: "Emily Johnson",
    email: "emily.johnson@peopleflow.com",
    department: "Human Resources",
    leaveType: "Annual Leave",
    startDate: "2026-12-28",
    endDate: "2027-01-02",
    days: 5,
    requestDate: "2026-12-15",
    status: "PENDING",
    reason: "Family holiday plans.",
    rejectionReason: "",
  },
  {
    id: 2,
    employee: "Michael Smith",
    email: "michael.smith@peopleflow.com",
    department: "Engineering",
    leaveType: "Sick Leave",
    startDate: "2026-12-20",
    endDate: "2026-12-22",
    days: 3,
    requestDate: "2026-12-19",
    status: "APPROVED",
    reason: "Medical recovery.",
    rejectionReason: "",
  },
  {
    id: 3,
    employee: "Sophia Williams",
    email: "sophia.williams@peopleflow.com",
    department: "Finance",
    leaveType: "Annual Leave",
    startDate: "2027-01-10",
    endDate: "2027-01-14",
    days: 5,
    requestDate: "2026-12-18",
    status: "PENDING",
    reason: "Personal vacation.",
    rejectionReason: "",
  },
  {
    id: 4,
    employee: "James Brown",
    email: "james.brown@peopleflow.com",
    department: "Marketing",
    leaveType: "Personal Leave",
    startDate: "2026-12-24",
    endDate: "2026-12-24",
    days: 1,
    requestDate: "2026-12-17",
    status: "REJECTED",
    reason: "Personal appointment.",
    rejectionReason: "Insufficient leave balance.",
  },
  {
    id: 5,
    employee: "Olivia Davis",
    email: "olivia.davis@peopleflow.com",
    department: "Engineering",
    leaveType: "Maternity Leave",
    startDate: "2027-01-05",
    endDate: "2027-03-05",
    days: 60,
    requestDate: "2026-12-10",
    status: "APPROVED",
    reason: "Maternity leave request.",
    rejectionReason: "",
  },
  {
    id: 6,
    employee: "William Miller",
    email: "william.miller@peopleflow.com",
    department: "Sales",
    leaveType: "Annual Leave",
    startDate: "2027-01-03",
    endDate: "2027-01-07",
    days: 5,
    requestDate: "2026-12-20",
    status: "PENDING",
    reason: "Annual vacation.",
    rejectionReason: "",
  },
  {
    id: 7,
    employee: "Isabella Wilson",
    email: "isabella.wilson@peopleflow.com",
    department: "Human Resources",
    leaveType: "Sick Leave",
    startDate: "2026-12-21",
    endDate: "2026-12-23",
    days: 3,
    requestDate: "2026-12-20",
    status: "APPROVED",
    reason: "Health reasons.",
    rejectionReason: "",
  },
];

const STORAGE_KEY = "peopleflow_leave_requests";

export function getLeaveRequests() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRequests));
  return initialRequests;
}

export function saveLeaveRequests(requests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

export function getLeaveRequestById(id) {
  return getLeaveRequests().find(
    (request) => String(request.id) === String(id)
  );
}

export function getLeaveDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  if (end < start) return 0;

  return Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
}
