
const STORAGE_KEY = "peopleflow_manager_leave_requests";

const initialLeaveRequests = [
  {
    id: "LEAVE-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    leaveType: "Annual Leave",
    startDate: "2026-12-29",
    endDate: "2026-12-31",
    days: 3,
    reason: "Family vacation.",
    status: "Pending",
    requestDate: "2026-12-26",
  },
  {
    id: "LEAVE-002",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    leaveType: "Sick Leave",
    startDate: "2026-12-28",
    endDate: "2026-12-28",
    days: 1,
    reason: "Medical appointment.",
    status: "Pending",
    requestDate: "2026-12-27",
  },
  {
    id: "LEAVE-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Marketing",
    leaveType: "Annual Leave",
    startDate: "2026-12-20",
    endDate: "2026-12-22",
    days: 3,
    reason: "Personal vacation.",
    status: "Approved",
    requestDate: "2026-12-15",
  },
  {
    id: "LEAVE-004",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "Human Resources",
    leaveType: "Unpaid Leave",
    startDate: "2026-12-18",
    endDate: "2026-12-19",
    days: 2,
    reason: "Personal reasons.",
    status: "Rejected",
    requestDate: "2026-12-14",
  },
  {
    id: "LEAVE-005",
    employeeId: "EMP-005",
    employeeName: "James Anderson",
    department: "Engineering",
    leaveType: "Annual Leave",
    startDate: "2027-01-05",
    endDate: "2027-01-07",
    days: 3,
    reason: "Travel plans.",
    status: "Pending",
    requestDate: "2026-12-27",
  },
];

export const getLeaveRequests = () => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (storedData) {
      return JSON.parse(storedData);
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialLeaveRequests)
    );

    return initialLeaveRequests;
  } catch (error) {
    console.error("Error loading leave requests:", error);
    return initialLeaveRequests;
  }
};

export const saveLeaveRequests = (requests) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch (error) {
    console.error("Error saving leave requests:", error);
  }
};

export const getLeaveRequestById = (id) => {
  return getLeaveRequests().find((request) => request.id === id);
};

export const updateLeaveRequestStatus = (id, status) => {
  const requests = getLeaveRequests();

  const updatedRequests = requests.map((request) =>
    request.id === id ? { ...request, status } : request
  );

  saveLeaveRequests(updatedRequests);

  return updatedRequests;
};
