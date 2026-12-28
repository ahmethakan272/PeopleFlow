
const STORAGE_KEY = "peopleflow_hr_recruitments";

const initialRecruitments = [
  {
    id: "HRR-001",
    jobTitle: "Frontend Developer",
    department: "Engineering",
    employmentType: "Full-time",
    location: "Istanbul",
    openings: 2,
    applicants: 24,
    postedDate: "2026-12-01",
    deadline: "2027-01-15",
    status: "Open",
    description: "Develop and maintain modern web applications using React.",
    requirements: "React, JavaScript, HTML, CSS and REST API knowledge.",
    hiringManager: "Michael Brown",
  },
  {
    id: "HRR-002",
    jobTitle: "HR Specialist",
    department: "Human Resources",
    employmentType: "Full-time",
    location: "Ankara",
    openings: 1,
    applicants: 12,
    postedDate: "2026-12-05",
    deadline: "2027-01-10",
    status: "Open",
    description: "Manage employee relations and HR operations.",
    requirements: "HR management experience and communication skills.",
    hiringManager: "Sarah Johnson",
  },
  {
    id: "HRR-003",
    jobTitle: "Financial Analyst",
    department: "Finance",
    employmentType: "Full-time",
    location: "Istanbul",
    openings: 1,
    applicants: 18,
    postedDate: "2026-11-15",
    deadline: "2026-12-20",
    status: "Closed",
    description: "Analyze financial data and prepare reports.",
    requirements: "Finance degree and Excel skills.",
    hiringManager: "Emily Davis",
  },
  {
    id: "HRR-004",
    jobTitle: "Marketing Intern",
    department: "Marketing",
    employmentType: "Internship",
    location: "Remote",
    openings: 3,
    applicants: 35,
    postedDate: "2026-12-10",
    deadline: "2027-02-01",
    status: "Open",
    description: "Support digital marketing campaigns.",
    requirements: "Interest in digital marketing and social media.",
    hiringManager: "David Wilson",
  },
];

export const getRecruitments = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRecruitments));
  return initialRecruitments;
};

export const saveRecruitments = (recruitments) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recruitments));
};

export const getRecruitmentById = (id) => {
  return getRecruitments().find((item) => item.id === id);
};

export const addRecruitment = (recruitment) => {
  const recruitments = getRecruitments();

  const newRecruitment = {
    ...recruitment,
    id: `HRR-${Date.now()}`,
  };

  saveRecruitments([...recruitments, newRecruitment]);
  return newRecruitment;
};

export const updateRecruitment = (id, updatedData) => {
  const recruitments = getRecruitments().map((item) =>
    item.id === id ? { ...item, ...updatedData } : item
  );

  saveRecruitments(recruitments);
};

export const deleteRecruitment = (id) => {
  const recruitments = getRecruitments().filter(
    (item) => item.id !== id
  );

  saveRecruitments(recruitments);
};
