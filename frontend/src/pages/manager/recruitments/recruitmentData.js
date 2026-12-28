const STORAGE_KEY = "peopleflow_manager_recruitments";

const initialRecruitments = [
  {
    id: "REC-001",
    position: "Frontend Developer",
    department: "Engineering",
    location: "Istanbul",
    employmentType: "Full-time",
    numberOfPositions: 2,
    applicants: 18,
    status: "Open",
    postedDate: "2026-12-10",
    closingDate: "2027-01-10",
    description: "React ve modern frontend teknolojilerinde deneyimli geliştirici aranıyor.",
  },
  {
    id: "REC-002",
    position: "Financial Analyst",
    department: "Finance",
    location: "Ankara",
    employmentType: "Full-time",
    numberOfPositions: 1,
    applicants: 12,
    status: "Open",
    postedDate: "2026-12-12",
    closingDate: "2027-01-15",
    description: "Finansal raporlama ve bütçe analizi alanında deneyimli aday aranıyor.",
  },
  {
    id: "REC-003",
    position: "Marketing Specialist",
    department: "Marketing",
    location: "Remote",
    employmentType: "Full-time",
    numberOfPositions: 1,
    applicants: 25,
    status: "Closed",
    postedDate: "2026-11-01",
    closingDate: "2026-12-15",
    description: "Dijital pazarlama kampanyalarını yönetecek uzman aranıyor.",
  },
  {
    id: "REC-004",
    position: "HR Specialist",
    department: "HR",
    location: "Istanbul",
    employmentType: "Part-time",
    numberOfPositions: 1,
    applicants: 9,
    status: "On Hold",
    postedDate: "2026-12-18",
    closingDate: "2027-01-20",
    description: "İnsan kaynakları süreçlerinde görev alacak uzman aranıyor.",
  },
  {
    id: "REC-005",
    position: "Backend Developer",
    department: "Engineering",
    location: "Remote",
    employmentType: "Full-time",
    numberOfPositions: 2,
    applicants: 21,
    status: "Open",
    postedDate: "2026-12-20",
    closingDate: "2027-01-25",
    description: "Java ve Spring Boot teknolojilerinde deneyimli geliştirici aranıyor.",
  },
];

export const getRecruitments = () => {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (storedData) {
    return JSON.parse(storedData);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRecruitments));
  return initialRecruitments;
};

export const getRecruitmentById = (id) => {
  return getRecruitments().find((item) => item.id === id);
};

export const getRecruitmentStats = () => {
  const recruitments = getRecruitments();

  return {
    total: recruitments.length,
    open: recruitments.filter((item) => item.status === "Open").length,
    closed: recruitments.filter((item) => item.status === "Closed").length,
    onHold: recruitments.filter((item) => item.status === "On Hold").length,
    totalApplicants: recruitments.reduce(
      (total, item) => total + Number(item.applicants || 0),
      0
    ),
  };
};