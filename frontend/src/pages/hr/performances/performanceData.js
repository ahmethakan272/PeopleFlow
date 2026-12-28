
const STORAGE_KEY = "peopleflow_hr_performances";

const initialPerformances = [
  {
    id: "HRPER-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    position: "Frontend Developer",
    reviewer: "Sarah Johnson",
    reviewPeriod: "Q4 2026",
    reviewDate: "2026-12-20",
    score: 92,
    rating: "Excellent",
    goals: "Complete frontend dashboard improvements.",
    achievements: "Delivered dashboard improvements ahead of schedule.",
    strengths: "Problem solving, teamwork, technical skills.",
    improvements: "Improve documentation habits.",
    comments: "Excellent overall performance.",
    status: "Completed",
  },
  {
    id: "HRPER-002",
    employeeId: "EMP-002",
    employeeName: "Sarah Johnson",
    department: "Human Resources",
    position: "HR Specialist",
    reviewer: "David Wilson",
    reviewPeriod: "Q4 2026",
    reviewDate: "2026-12-22",
    score: 85,
    rating: "Very Good",
    goals: "Improve recruitment processes.",
    achievements: "Successfully coordinated multiple recruitment processes.",
    strengths: "Communication, organization.",
    improvements: "Improve reporting efficiency.",
    comments: "Strong performance throughout the quarter.",
    status: "Completed",
  },
  {
    id: "HRPER-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Engineering",
    position: "Software Engineer",
    reviewer: "Sarah Johnson",
    reviewPeriod: "Q4 2026",
    reviewDate: "2026-12-27",
    score: 0,
    rating: "Not Rated",
    goals: "Complete assigned development tasks.",
    achievements: "",
    strengths: "",
    improvements: "",
    comments: "",
    status: "Pending",
  },
  {
    id: "HRPER-004",
    employeeId: "EMP-004",
    employeeName: "Emily Davis",
    department: "Finance",
    position: "Financial Analyst",
    reviewer: "David Wilson",
    reviewPeriod: "Q4 2026",
    reviewDate: "2026-12-25",
    score: 76,
    rating: "Good",
    goals: "Improve financial reporting accuracy.",
    achievements: "Completed monthly financial reports.",
    strengths: "Analytical thinking.",
    improvements: "Time management.",
    comments: "Good performance with room for improvement.",
    status: "Completed",
  },
];

export const getPerformances = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) return JSON.parse(stored);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPerformances));
  return initialPerformances;
};

export const savePerformances = (performances) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(performances));
};

export const getPerformanceById = (id) =>
  getPerformances().find((item) => item.id === id);

export const addPerformance = (performance) => {
  const performances = getPerformances();

  const newPerformance = {
    ...performance,
    id: `HRPER-${Date.now()}`,
  };

  savePerformances([...performances, newPerformance]);
  return newPerformance;
};

export const updatePerformance = (id, updatedData) => {
  const performances = getPerformances().map((item) =>
    item.id === id ? { ...item, ...updatedData } : item
  );

  savePerformances(performances);
};

export const deletePerformance = (id) => {
  const performances = getPerformances().filter((item) => item.id !== id);
  savePerformances(performances);
};

export const getPerformanceRating = (score) => {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Very Good";
  if (score >= 70) return "Good";
  if (score >= 60) return "Needs Improvement";
  if (score > 0) return "Poor";
  return "Not Rated";
};
