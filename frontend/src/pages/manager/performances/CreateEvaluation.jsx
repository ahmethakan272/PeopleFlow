import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./CreateEvaluation.css";

const initialScores = {
  productivityScore: "5",
  workQualityScore: "5",
  teamworkScore: "5",
  communicationScore: "5",
  responsibilityScore: "5",
  problemSolvingScore: "5",
  disciplineScore: "5",
};

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function CreateEvaluation() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [evaluatorId, setEvaluatorId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    employeeId: "",
    evaluationPeriod: "",
    evaluationDate: getLocalDate(),
    periodStartDate: "",
    periodEndDate: "",
    ...initialScores,
    comment: "",
    strengths: "",
    areasForImprovement: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [employeesResponse, profileResponse] = await Promise.all([
          api.get("/employees/manager"),
          api.get("/employees/me"),
        ]);

        setEmployees(
          Array.isArray(employeesResponse.data)
            ? employeesResponse.data
            : []
        );

        setEvaluatorId(profileResponse.data?.id ?? null);
      } catch (err) {
        console.error("Failed to load evaluation form data:", err);
        setError(
          "Could not load team members or manager information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!evaluatorId) {
      setError("Manager information could not be found.");
      return;
    }

    if (!formData.employeeId) {
      setError("Please select an employee.");
      return;
    }

    if (
      !formData.evaluationPeriod ||
      !formData.evaluationDate ||
      !formData.periodStartDate ||
      !formData.periodEndDate
    ) {
      setError("Please fill in all required date and period fields.");
      return;
    }

    if (formData.evaluationDate > getLocalDate()) {
      setError("Evaluation date cannot be in the future.");
      return;
    }

    if (formData.periodStartDate > formData.periodEndDate) {
      setError("Period start date cannot be after period end date.");
      return;
    }

    if (
      formData.evaluationDate < formData.periodStartDate ||
      formData.evaluationDate > formData.periodEndDate
    ) {
      setError("Evaluation date must be within the evaluation period.");
      return;
    }

    const scoreFields = [
      "productivityScore",
      "workQualityScore",
      "teamworkScore",
      "communicationScore",
      "responsibilityScore",
      "problemSolvingScore",
      "disciplineScore",
    ];

    for (const field of scoreFields) {
      const score = Number(formData[field]);

      if (!Number.isInteger(score) || score < 1 || score > 10) {
        setError("All evaluation scores must be between 1 and 10.");
        return;
      }
    }

    if (formData.comment.length > 500) {
      setError("Comment cannot exceed 500 characters.");
      return;
    }

    if (
      formData.strengths.length > 1000 ||
      formData.areasForImprovement.length > 1000
    ) {
      setError("Strengths and improvement areas cannot exceed 1000 characters.");
      return;
    }

    const requestData = {
      employeeId: Number(formData.employeeId),
      evaluatorId: Number(evaluatorId),
      evaluationPeriod: formData.evaluationPeriod,
      evaluationDate: formData.evaluationDate,
      periodStartDate: formData.periodStartDate,
      periodEndDate: formData.periodEndDate,
      productivityScore: Number(formData.productivityScore),
      workQualityScore: Number(formData.workQualityScore),
      teamworkScore: Number(formData.teamworkScore),
      communicationScore: Number(formData.communicationScore),
      responsibilityScore: Number(formData.responsibilityScore),
      problemSolvingScore: Number(formData.problemSolvingScore),
      disciplineScore: Number(formData.disciplineScore),
      comment: formData.comment.trim(),
      strengths: formData.strengths.trim(),
      areasForImprovement: formData.areasForImprovement.trim(),
    };

    try {
      setSubmitting(true);

      await api.post("/performance-evaluations", requestData);

      alert("Performance evaluation created successfully!");
      navigate("/manager/performances");
    } catch (err) {
      console.error("Failed to create performance evaluation:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create performance evaluation. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="create-evaluation-page">
        <p>Loading evaluation form...</p>
      </div>
    );
  }

  return (
    <div className="create-evaluation-page">
      <div className="create-evaluation-header">
        <div>
          <h1>New Performance Evaluation</h1>
          <p>Create a performance evaluation for a team member.</p>
        </div>

        <button
          type="button"
          className="evaluation-cancel-button"
          onClick={() => navigate("/manager/performances")}
        >
          Cancel
        </button>
      </div>

      {error && (
        <div className="dashboard-error" role="alert">
          {error}
        </div>
      )}

      <form className="evaluation-form" onSubmit={handleSubmit}>
        <h2>Employee Information</h2>

        <div className="evaluation-form-grid">
          <div className="evaluation-form-group">
            <label htmlFor="employeeId">Team Member *</label>
            <select
              id="employeeId"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              required
            >
              <option value="">Select an employee</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.firstName} {employee.lastName} - {employee.employeeNumber}
                </option>
              ))}
            </select>
          </div>

          <div className="evaluation-form-group">
            <label>Evaluator</label>
            <input value="Current Manager" disabled />
          </div>

          <div className="evaluation-form-group">
            <label htmlFor="evaluationPeriod">Evaluation Period *</label>
            <select
              id="evaluationPeriod"
              name="evaluationPeriod"
              value={formData.evaluationPeriod}
              onChange={handleChange}
              required
            >
              <option value="">Select period</option>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="SEMI_ANNUALLY">Semi-annually</option>
              <option value="ANNUALLY">Annually</option>
            </select>
          </div>

          <div className="evaluation-form-group">
            <label htmlFor="evaluationDate">Evaluation Date *</label>
            <input
              id="evaluationDate"
              type="date"
              name="evaluationDate"
              value={formData.evaluationDate}
              max={getLocalDate()}
              onChange={handleChange}
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label htmlFor="periodStartDate">Period Start Date *</label>
            <input
              id="periodStartDate"
              type="date"
              name="periodStartDate"
              value={formData.periodStartDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label htmlFor="periodEndDate">Period End Date *</label>
            <input
              id="periodEndDate"
              type="date"
              name="periodEndDate"
              value={formData.periodEndDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <h2>Evaluation Scores</h2>
        <p>Rate each category from 1 to 10.</p>

        <div className="evaluation-form-grid">
          {[
            ["productivityScore", "Productivity"],
            ["workQualityScore", "Work Quality"],
            ["teamworkScore", "Teamwork"],
            ["communicationScore", "Communication"],
            ["responsibilityScore", "Responsibility"],
            ["problemSolvingScore", "Problem Solving"],
            ["disciplineScore", "Discipline"],
          ].map(([name, label]) => (
            <div className="evaluation-form-group" key={name}>
              <label htmlFor={name}>{label} Score *</label>
              <input
                id={name}
                type="number"
                name={name}
                min="1"
                max="10"
                step="1"
                value={formData[name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}
        </div>

        <h2>Feedback</h2>

        <div className="evaluation-form-group">
          <label htmlFor="strengths">Strengths</label>
          <textarea
            id="strengths"
            name="strengths"
            value={formData.strengths}
            onChange={handleChange}
            rows="3"
            maxLength="1000"
            placeholder="Employee's strengths..."
          />
        </div>

        <div className="evaluation-form-group">
          <label htmlFor="areasForImprovement">
            Areas for Improvement
          </label>
          <textarea
            id="areasForImprovement"
            name="areasForImprovement"
            value={formData.areasForImprovement}
            onChange={handleChange}
            rows="3"
            maxLength="1000"
            placeholder="Areas that need improvement..."
          />
        </div>

        <div className="evaluation-form-group">
          <label htmlFor="comment">Comments</label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            rows="3"
            maxLength="500"
            placeholder="Additional comments..."
          />
        </div>

        <div className="evaluation-form-actions">
          <button
            type="button"
            className="evaluation-cancel-button"
            onClick={() => navigate("/manager/performances")}
            disabled={submitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="evaluation-submit-button"
            disabled={submitting || employees.length === 0}
          >
            {submitting ? "Creating..." : "Create Evaluation"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateEvaluation;
