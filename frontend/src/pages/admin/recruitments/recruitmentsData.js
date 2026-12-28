
const initialCandidates = [
  {
    id: 1,
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    position: "Frontend Developer",
    applicationDate: "2026-12-18",
    interviewDate: "2026-12-29",
    status: "INTERVIEW",
    reviewer: "Sarah Johnson",
  },
  {
    id: 2,
    name: "James Wilson",
    email: "james.wilson@email.com",
    position: "Backend Developer",
    applicationDate: "2026-12-17",
    interviewDate: "2026-12-30",
    status: "REVIEWING",
    reviewer: "Michael Brown",
  },
  {
    id: 3,
    name: "Sophia Anderson",
    email: "sophia.anderson@email.com",
    position: "UI/UX Designer",
    applicationDate: "2026-12-15",
    interviewDate: "",
    status: "NEW",
    reviewer: "Sarah Johnson",
  },
  {
    id: 4,
    name: "Noah Taylor",
    email: "noah.taylor@email.com",
    position: "HR Specialist",
    applicationDate: "2026-12-12",
    interviewDate: "2026-12-22",
    status: "ACCEPTED",
    reviewer: "Emily Davis",
  },
  {
    id: 5,
    name: "Emma Thomas",
    email: "emma.thomas@email.com",
    position: "Frontend Developer",
    applicationDate: "2026-12-10",
    interviewDate: "2026-12-20",
    status: "REJECTED",
    reviewer: "Michael Brown",
  },
  {
    id: 6,
    name: "Liam Garcia",
    email: "liam.garcia@email.com",
    position: "Data Analyst",
    applicationDate: "2026-12-08",
    interviewDate: "",
    status: "NEW",
    reviewer: "Emily Davis",
  },
];

const STORAGE_KEY = "peopleflow_recruitments";

export const getRecruitments = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCandidates));
  return initialCandidates;
};

export const saveRecruitments = (candidates) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
};

export const getRecruitmentById = (id) => {
  return getRecruitments().find(
    (candidate) => String(candidate.id) === String(id)
  );
};
