const STORAGE_KEY = "peopleflow_employee_leave_requests";

const initialLeaveRequests = [
  {
    id: "LEAVE-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    leaveType: "Annual Leave",
    startDate: "2027-01-05",
    endDate: "2027-01-07",
    days: 3,
    reason: "Family vacation",
    status: "Pending",
    requestDate: "2026-12-27",
  },
  {
    id: "LEAVE-002",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    leaveType: "Sick Leave",
    startDate: "2026-12-15",
    endDate: "2026-12-15",
    days: 1,
    reason: "Medical appointment",
    status: "Approved",
    requestDate: "2026-12-14",
  },
  {
    id: "LEAVE-003",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    leaveType: "Annual Leave",
    startDate: "2026-11-10",
    endDate: "2026-11-12",
    days: 3,
    reason: "Personal reasons",
    status: "Rejected",
    requestDate: "2026-11-01",
  },
];

export const getLeaveRequests = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialLeaveRequests)
  );

  return initialLeaveRequests;
};

export const saveLeaveRequests = (requests) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
};

export const getLeaveRequestById = (id) => {
  return getLeaveRequests().find((request) => request.id === id);
};

export const addLeaveRequest = (request) => {
  const requests = getLeaveRequests();

  const newRequest = {
    ...request,
    id: `LEAVE-${Date.now()}`,
    employeeId: "EMP-001",
    employeeName: "John Smith",
    status: "Pending",
    requestDate: new Date().toISOString().split("T")[0],
  };

  saveLeaveRequests([newRequest, ...requests]);

  return newRequest;
};

export const getLeaveRequestStats = () => {
  const requests = getLeaveRequests();

  return {
    total: requests.length,
    pending: requests.filter((item) => item.status === "Pending").length,
    approved: requests.filter((item) => item.status === "Approved").length,
    rejected: requests.filter((item) => item.status === "Rejected").length,
  };
};