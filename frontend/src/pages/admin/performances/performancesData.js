const STORAGE_KEY = "peopleflow_performances";

const initialEvaluations = [
  {
    id: 1,
    employee: "John Smith",
    evaluator: "Robert Wilson",
    department: "Engineering",
    period: "QUARTERLY",
    evaluationDate: "2026-12-15",
    score: 4.5,
    feedback: "Excellent technical performance and teamwork.",
  },
  {
    id: 2,
    employee: "Sarah Johnson",
    evaluator: "Emily Davis",
    department: "Human Resources",
    period: "ANNUALLY",
    evaluationDate: "2026-12-10",
    score: 4.8,
    feedback: "Outstanding communication and leadership skills.",
  },
  {
    id: 3,
    employee: "Michael Brown",
    evaluator: "Robert Wilson",
    department: "Finance",
    period: "QUARTERLY",
    evaluationDate: "2026-11-28",
    score: 3.6,
    feedback: "Good performance with room for improvement.",
  },
  {
    id: 4,
    employee: "Emily Davis",
    evaluator: "Sarah Johnson",
    department: "Marketing",
    period: "MONTHLY",
    evaluationDate: "2026-12-05",
    score: 4.2,
    feedback: "Consistently meets expectations.",
  },
  {
    id: 5,
    employee: "David Wilson",
    evaluator: "Robert Wilson",
    department: "Engineering",
    period: "ANNUALLY",
    evaluationDate: "2026-11-20",
    score: 4.0,
    feedback: "Strong contribution to team projects.",
  },
];

export function getPerformances() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored === null) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEvaluations));
    return initialEvaluations;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return initialEvaluations;
  }
}

export function savePerformances(evaluations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluations));
}

export function getPerformanceById(id) {
  return getPerformances().find(
    (item) => String(item.id) === String(id)
  );
}

export function getNextPerformanceId() {
  const evaluations = getPerformances();

  return evaluations.length
    ? Math.max(...evaluations.map((item) => Number(item.id))) + 1
    : 1;
}

export const periodLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  SEMI_ANNUALLY: "Semi-annually",
  ANNUALLY: "Annually",
};

export function formatPerformanceDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}