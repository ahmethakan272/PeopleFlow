const STORAGE_KEY = "peopleflow_employee_performance";

const initialEvaluations = [
  {
    id: "PERF-EMP-001",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    reviewer: "Michael Brown",
    reviewPeriod: "July - December 2026",
    reviewDate: "2026-12-20",
    overallScore: 4.5,
    technicalSkills: 5,
    communication: 4,
    teamwork: 5,
    problemSolving: 4,
    status: "Completed",
    strengths:
      "Strong technical knowledge, effective teamwork and consistent delivery of assigned tasks.",
    improvements:
      "Continue improving communication during complex project discussions.",
    comments:
      "Excellent performance throughout the review period. Keep up the good work.",
  },
  {
    id: "PERF-EMP-002",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    reviewer: "Michael Brown",
    reviewPeriod: "January - June 2026",
    reviewDate: "2026-06-25",
    overallScore: 4.2,
    technicalSkills: 4,
    communication: 4,
    teamwork: 5,
    problemSolving: 4,
    status: "Completed",
    strengths:
      "Good collaboration skills and reliable task completion.",
    improvements:
      "Develop advanced technical skills and take more initiative.",
    comments:
      "A successful review period with noticeable professional growth.",
  },
  {
    id: "PERF-EMP-003",
    employeeId: "EMP-001",
    employeeName: "John Smith",
    reviewer: "Michael Brown",
    reviewPeriod: "January - June 2025",
    reviewDate: "2025-06-20",
    overallScore: 3.8,
    technicalSkills: 4,
    communication: 3,
    teamwork: 4,
    problemSolving: 4,
    status: "Completed",
    strengths:
      "Responsible employee with good problem-solving abilities.",
    improvements:
      "Improve communication and collaboration across departments.",
    comments:
      "Good performance with opportunities for further development.",
  },
];

export const getEvaluations = () => {
  const storedEvaluations = localStorage.getItem(STORAGE_KEY);

  if (storedEvaluations) {
    return JSON.parse(storedEvaluations);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialEvaluations)
  );

  return initialEvaluations;
};

export const saveEvaluations = (evaluations) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(evaluations)
  );
};

export const getEvaluationById = (id) => {
  return getEvaluations().find(
    (evaluation) => evaluation.id === id
  );
};

export const getPerformanceStats = () => {
  const evaluations = getEvaluations();

  const completed = evaluations.filter(
    (evaluation) => evaluation.status === "Completed"
  );

  const averageScore =
    completed.length > 0
      ? completed.reduce(
          (total, evaluation) => total + evaluation.overallScore,
          0
        ) / completed.length
      : 0;

  return {
    totalEvaluations: evaluations.length,
    completedEvaluations: completed.length,
    averageScore: Number(averageScore.toFixed(1)),
    latestScore: evaluations[0]?.overallScore || 0,
  };
};