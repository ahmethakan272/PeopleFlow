
import "./CreateEvaluation.css";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

const initialForm = {
  employeeId: "",
  evaluatorId: "",
  evaluationPeriod: "",
  evaluationDate: "",
  periodStartDate: "",
  periodEndDate: "",
  productivityScore: "",
  workQualityScore: "",
  teamworkScore: "",
  communicationScore: "",
  responsibilityScore: "",
  problemSolvingScore: "",
  disciplineScore: "",
  strengths: "",
  areasForImprovement: "",
  comment: "",
};

const scoreFields = [
  { name: "productivityScore", label: "Productivity" },
  { name: "workQualityScore", label: "Work Quality" },
  { name: "teamworkScore", label: "Teamwork" },
  { name: "communicationScore", label: "Communication" },
  { name: "responsibilityScore", label: "Responsibility" },
  { name: "problemSolvingScore", label: "Problem Solving" },
  { name: "disciplineScore", label: "Discipline" },
];

function CreateEvaluation() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [reviewers, setReviewers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const storedRoles = localStorage.getItem("roles");
  let roles = [];

  try {
    roles = JSON.parse(storedRoles || "[]");
  } catch {
    roles = [];
  }

  const isHR = Array.isArray(roles) && roles.includes("HR");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingEmployees(true);

        if (isHR) {
          const [employeesResponse, currentEmployeeResponse] =
            await Promise.all([
              api.get("/employees"),
              api.get("/employees/me"),
            ]);

          const employeeList = Array.isArray(employeesResponse.data)
            ? employeesResponse.data
            : [];

          const currentEmployee = currentEmployeeResponse.data;

          if (!currentEmployee?.id) {
            throw new Error("Your employee record could not be found.");
          }

          setEmployees(employeeList);

          setForm((previous) => ({
            ...previous,
            evaluatorId: String(currentEmployee.id),
          }));
        } else {
          const [employeesResponse, usersResponse] = await Promise.all([
            api.get("/employees"),
            api.get("/users"),
          ]);

          const employeeList = Array.isArray(employeesResponse.data)
            ? employeesResponse.data
            : [];

          const userList = Array.isArray(usersResponse.data)
            ? usersResponse.data
            : [];

          setEmployees(employeeList);

          const eligibleReviewers = employeeList.filter((employee) => {
            if (!employee.userId) return false;

            const user = userList.find(
              (item) => Number(item.id) === Number(employee.userId)
            );

            return (
              Array.isArray(user?.roles) &&
              user.roles.some((role) => role !== "EMPLOYEE")
            );
          });

          setReviewers(eligibleReviewers);
        }
      } catch (err) {
        console.error("Failed to fetch evaluation data:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load evaluation data. Please check your permissions."
        );
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchData();
  }, [isHR]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const requiredFields = [
      "employeeId",
      "evaluatorId",
      "evaluationPeriod",
      "evaluationDate",
      "periodStartDate",
      "periodEndDate",
      ...scoreFields.map((field) => field.name),
    ];

    const missingField = requiredFields.some(
      (field) => form[field] === ""
    );

    if (missingField) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.periodEndDate < form.periodStartDate) {
      setError("Period end date cannot be before the start date.");
      return;
    }

    const scores = scoreFields.map((field) =>
      Number(form[field.name])
    );

    if (scores.some((score) => score < 1 || score > 10)) {
      setError("All evaluation scores must be between 1 and 10.");
      return;
    }

    const payload = {
      employeeId: Number(form.employeeId),
      evaluatorId: Number(form.evaluatorId),
      evaluationPeriod: form.evaluationPeriod,
      evaluationDate: form.evaluationDate,
      periodStartDate: form.periodStartDate,
      periodEndDate: form.periodEndDate,
      productivityScore: Number(form.productivityScore),
      workQualityScore: Number(form.workQualityScore),
      teamworkScore: Number(form.teamworkScore),
      communicationScore: Number(form.communicationScore),
      responsibilityScore: Number(form.responsibilityScore),
      problemSolvingScore: Number(form.problemSolvingScore),
      disciplineScore: Number(form.disciplineScore),
      strengths: form.strengths.trim(),
      areasForImprovement: form.areasForImprovement.trim(),
      comment: form.comment.trim(),
    };

    try {
      setSubmitting(true);

      await api.post("/performance-evaluations", payload);

      navigate("/performance");
    } catch (err) {
      console.error("Failed to create evaluation:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create evaluation. Please check the information and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-evaluation-main">
        <Topbar
          title="Create Evaluation"
          subtitle="Create a new employee performance review"
        />

        <section className="create-evaluation-content">
          <div className="create-evaluation-top-actions">
            <div className="create-evaluation-breadcrumb">
              <Link to="/performance">Performance Evaluations</Link>
              <span>/</span>
              <strong>Create Evaluation</strong>
            </div>

            <Link
              to="/performance"
              className="create-evaluation-back-btn"
            >
              <ArrowLeft size={16} />
              Back to Performance Evaluations
            </Link>
          </div>

          <div className="create-evaluation-heading">
            <h1>New Performance Evaluation</h1>
            <p>
              Enter employee details and complete the evaluation criteria.
            </p>
          </div>

          <form className="create-evaluation-form" onSubmit={handleSubmit}>
            <div className="create-evaluation-form-section">
              <div className="create-evaluation-section-heading">
                <h2>Employee Information</h2>
                <p>Select the employee and define the review period.</p>
              </div>

              <div className="create-evaluation-fields">
                <div className="create-evaluation-field">
                  <label htmlFor="employeeId">Employee</label>
                  <select
                    id="employeeId"
                    name="employeeId"
                    value={form.employeeId}
                    onChange={handleChange}
                    required
                    disabled={loadingEmployees}
                  >
                    <option value="">
                      {loadingEmployees
                        ? "Loading employees..."
                        : "Select employee"}
                    </option>

                    {employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>
                        {employee.firstName} {employee.lastName} (
                        {employee.employeeNumber})
                      </option>
                    ))}
                  </select>
                </div>

                {!isHR && (
                  <div className="create-evaluation-field">
                    <label htmlFor="evaluatorId">Reviewer</label>
                    <select
                      id="evaluatorId"
                      name="evaluatorId"
                      value={form.evaluatorId}
                      onChange={handleChange}
                      required
                      disabled={loadingEmployees}
                    >
                      <option value="">
                        {loadingEmployees
                          ? "Loading reviewers..."
                          : reviewers.length === 0
                            ? "No eligible reviewers found"
                            : "Select reviewer"}
                      </option>

                      {reviewers.map((employee) => (
                        <option key={employee.id} value={employee.id}>
                          {employee.firstName} {employee.lastName} (
                          {employee.employeeNumber})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="create-evaluation-field">
                  <label htmlFor="evaluationPeriod">Evaluation Period</label>
                  <select
                    id="evaluationPeriod"
                    name="evaluationPeriod"
                    value={form.evaluationPeriod}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select period</option>
                    <option value="MONTHLY">Monthly</option>
                    <option value="QUARTERLY">Quarterly</option>
                    <option value="SEMI_ANNUALLY">Semi Annually</option>
                    <option value="ANNUALLY">Annually</option>
                  </select>
                </div>

                <div className="create-evaluation-field">
                  <label htmlFor="evaluationDate">Evaluation Date</label>
                  <input
                    id="evaluationDate"
                    type="date"
                    name="evaluationDate"
                    value={form.evaluationDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="create-evaluation-field">
                  <label htmlFor="periodStartDate">Period Start Date</label>
                  <input
                    id="periodStartDate"
                    type="date"
                    name="periodStartDate"
                    value={form.periodStartDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="create-evaluation-field">
                  <label htmlFor="periodEndDate">Period End Date</label>
                  <input
                    id="periodEndDate"
                    type="date"
                    name="periodEndDate"
                    value={form.periodEndDate}
                    onChange={handleChange}
                    required
                    min={form.periodStartDate || undefined}
                  />
                </div>
              </div>
            </div>

            <div className="create-evaluation-form-section">
              <div className="create-evaluation-section-heading">
                <h2>Performance Criteria</h2>
                <p>Rate each category on a scale from 1 to 10.</p>
              </div>

              <div className="create-evaluation-fields">
                {scoreFields.map((criterion) => (
                  <div
                    className="create-evaluation-field"
                    key={criterion.name}
                  >
                    <label htmlFor={criterion.name}>
                      {criterion.label}
                    </label>

                    <select
                      id={criterion.name}
                      name={criterion.name}
                      value={form[criterion.name]}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select score</option>

                      {Array.from({ length: 10 }, (_, index) => index + 1).map(
                        (score) => (
                          <option key={score} value={score}>
                            {score} / 10
                          </option>
                        )
                      )}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="create-evaluation-form-section">
              <div className="create-evaluation-section-heading">
                <h2>Evaluation Feedback</h2>
                <p>
                  Provide detailed feedback about employee performance.
                </p>
              </div>

              <div className="create-evaluation-feedback-fields">
                <div className="create-evaluation-field">
                  <label htmlFor="strengths">
                    Strengths & Achievements
                  </label>
                  <textarea
                    id="strengths"
                    name="strengths"
                    rows="4"
                    maxLength={1000}
                    value={form.strengths}
                    onChange={handleChange}
                    placeholder="Describe the employee's strengths and achievements..."
                  />
                </div>

                <div className="create-evaluation-field">
                  <label htmlFor="areasForImprovement">
                    Areas for Improvement
                  </label>
                  <textarea
                    id="areasForImprovement"
                    name="areasForImprovement"
                    rows="4"
                    maxLength={1000}
                    value={form.areasForImprovement}
                    onChange={handleChange}
                    placeholder="Describe areas where the employee can improve..."
                  />
                </div>

                <div className="create-evaluation-field">
                  <label htmlFor="comment">
                    Overall Reviewer Comments
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    rows="5"
                    maxLength={500}
                    value={form.comment}
                    onChange={handleChange}
                    placeholder="Write your overall evaluation comments..."
                  />
                </div>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                style={{ color: "#dc2626", marginTop: "12px" }}
              >
                {error}
              </p>
            )}

            <div className="create-evaluation-form-actions">
              <Link
                to="/performance"
                className="create-evaluation-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="create-evaluation-save"
                disabled={submitting || loadingEmployees}
              >
                {submitting ? "Creating..." : "Create Evaluation"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default CreateEvaluation;
