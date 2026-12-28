const STORAGE_KEY = "peopleflow_manager_performance";

const initialEvaluations = [
  {
    id: "PERF-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    department: "Engineering",
    position: "Software Developer",
    evaluationPeriod: "2026 Q4",
    evaluationDate: "2026-12-20",
    reviewer: "Manager",
    score: 88,
    strengths: "Strong technical skills and teamwork.",
    improvements: "Improve documentation and communication.",
    comments: "Very good overall performance.",
    status: "Completed",
  },
  {
    id: "PERF-002",
    employeeId: "EMP-002",
    employeeName: "Emily Davis",
    department: "Finance",
    position: "Financial Analyst",
    evaluationPeriod: "2026 Q4",
    evaluationDate: "2026-12-22",
    reviewer: "Manager",
    score: 92,
    strengths: "Excellent analytical and problem-solving skills.",
    improvements: "Continue developing leadership skills.",
    comments: "Outstanding performance.",
    status: "Completed",
  },
  {
    id: "PERF-003",
    employeeId: "EMP-003",
    employeeName: "Michael Brown",
    department: "Marketing",
    position: "Marketing Specialist",
    evaluationPeriod: "2026 Q4",
    evaluationDate: "2026-12-25",
    reviewer: "Manager",
    score: 0,
    strengths: "",
    improvements: "",
    comments: "",
    status: "Pending",
  },
  {
    id: "PERF-004",
    employeeId: "EMP-004",
    employeeName: "David Wilson",
    department: "HR",
    position: "HR Specialist",
    evaluationPeriod: "2026 Q4",
    evaluationDate: "2026-12-26",
    reviewer: "Manager",
    score: 85,
    strengths: "Good communication and organization.",
    improvements: "Improve time management.",
    comments: "Consistent performance.",
    status: "Completed",
  },
];

export const getEvaluations = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      return JSON.parse(stored);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEvaluations));
    return initialEvaluations;
  } catch (error) {
    console.error("Error loading evaluations:", error);
    return initialEvaluations;
  }
};

export const saveEvaluations = (evaluations) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluations));
};

export const getEvaluationById = (id) => {
  return getEvaluations().find((evaluation) => evaluation.id === id);
};

export const addEvaluation = (evaluation) => {
  const evaluations = getEvaluations();
  const newEvaluation = {
    ...evaluation,
    id: `PERF-${Date.now()}`,
  };

  saveEvaluations([newEvaluation, ...evaluations]);
  return newEvaluation;
};

export const getPerformanceStats = (evaluations) => ({
  total: evaluations.length,
  completed: evaluations.filter((item) => item.status === "Completed").length,
  pending: evaluations.filter((item) => item.status === "Pending").length,
  averageScore:
    evaluations.filter((item) => item.status === "Completed").length > 0
      ? Math.round(
          evaluations
            .filter((item) => item.status === "Completed")
            .reduce((total, item) => total + Number(item.score || 0), 0) /
            evaluations.filter((item) => item.status === "Completed").length
        )
      : 0,
});