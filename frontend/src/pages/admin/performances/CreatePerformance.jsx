
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../../../api/axios";
import "./PerformanceForm.css";

const initialForm = {
  employeeId: "",
  evaluationPeriod: "QUARTERLY",
  evaluationDate: new Date().toISOString().slice(0, 10),
  productivityScore: 5,
  workQualityScore: 5,
  teamworkScore: 5,
  communicationScore: 5,
  responsibilityScore: 5,
  problemSolvingScore: 5,
  disciplineScore: 5,
  comment: "",
  strengths: "",
  areasForImprovement: "",
  periodStartDate: "",
  periodEndDate: "",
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

function CreatePerformance() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [employees, setEmployees] = useState([]);
  const [evaluator, setEvaluator] = useState(null);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeesResponse, evaluatorResponse] = await Promise.all([
          api.get("/employees"),
          api.get("/employees/me"),
        ]);

        setEmployees(employeesResponse.data || []);
        setEvaluator(evaluatorResponse.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee information could not be loaded."
        );
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!evaluator?.id) {
      setError("Current evaluator information could not be found.");
      return;
    }

    if (form.periodStartDate > form.periodEndDate) {
      setError("Period start date cannot be after period end date.");
      return;
    }

    if (
      form.evaluationDate < form.periodStartDate ||
      form.evaluationDate > form.periodEndDate
    ) {
      setError("Evaluation date must be within the evaluation period.");
      return;
    }

    const payload = {
      ...form,
      employeeId: Number(form.employeeId),
      evaluatorId: evaluator.id,
      productivityScore: Number(form.productivityScore),
      workQualityScore: Number(form.workQualityScore),
      teamworkScore: Number(form.teamworkScore),
      communicationScore: Number(form.communicationScore),
      responsibilityScore: Number(form.responsibilityScore),
      problemSolvingScore: Number(form.problemSolvingScore),
      disciplineScore: Number(form.disciplineScore),
    };

    try {
      setSubmitting(true);
      await api.post("/performance-evaluations", payload);
      navigate("/admin/performances");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Performance evaluation could not be created."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="performance-form-page">
      <div className="performance-form-header">
        <div>
          <h1>New Performance Evaluation</h1>
          <p>Create a new employee performance evaluation.</p>
        </div>

        <button
          className="performance-back-btn"
          type="button"
          onClick={() => navigate("/admin/performances")}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <form className="performance-form-card" onSubmit={handleSubmit}>
        <div className="performance-form-grid">
          <div className="performance-form-group">
            <label>Employee</label>
            <select
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              required
              disabled={loadingEmployees}
            >
              <option value="">
                {loadingEmployees ? "Loading employees..." : "Select employee"}
              </option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.firstName} {employee.lastName} ({employee.employeeNumber})
                </option>
              ))}
            </select>
          </div>

          <div className="performance-form-group">
            <label>Evaluator</label>
            <input
              type="text"
              value={
                evaluator
                  ? `${evaluator.firstName} ${evaluator.lastName}`
                  : ""
              }
              placeholder="Current logged-in employee"
              readOnly
              disabled
            />
          </div>

          <div className="performance-form-group">
            <label>Evaluation Period</label>
            <select
              name="evaluationPeriod"
              value={form.evaluationPeriod}
              onChange={handleChange}
              required
            >
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="SEMI_ANNUALLY">Semi-annually</option>
              <option value="ANNUALLY">Annually</option>
            </select>
          </div>

          <div className="performance-form-group">
            <label>Evaluation Date</label>
            <input
              type="date"
              name="evaluationDate"
              value={form.evaluationDate}
              onChange={handleChange}
              max={new Date().toISOString().slice(0, 10)}
              required
            />
          </div>

          <div className="performance-form-group">
            <label>Period Start Date</label>
            <input
              type="date"
              name="periodStartDate"
              value={form.periodStartDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="performance-form-group">
            <label>Period End Date</label>
            <input
              type="date"
              name="periodEndDate"
              value={form.periodEndDate}
              onChange={handleChange}
              required
            />
          </div>

          {scoreFields.map((field) => (
            <div className="performance-form-group" key={field.name}>
              <label>{field.label} Score (1-10)</label>
              <input
                type="number"
                name={field.name}
                min="1"
                max="10"
                step="1"
                value={form[field.name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <div className="performance-form-group full">
            <label>Comment</label>
            <textarea
              name="comment"
              value={form.comment}
              onChange={handleChange}
              placeholder="General evaluation comment..."
              maxLength={500}
              rows="3"
            />
          </div>

          <div className="performance-form-group full">
            <label>Strengths</label>
            <textarea
              name="strengths"
              value={form.strengths}
              onChange={handleChange}
              placeholder="Employee's strengths..."
              maxLength={1000}
              rows="3"
            />
          </div>

          <div className="performance-form-group full">
            <label>Areas for Improvement</label>
            <textarea
              name="areasForImprovement"
              value={form.areasForImprovement}
              onChange={handleChange}
              placeholder="Areas where the employee can improve..."
              maxLength={1000}
              rows="3"
            />
          </div>
        </div>

        {error && <p className="performance-form-error">{error}</p>}

        <div className="performance-form-footer">
          <button
            type="button"
            className="performance-cancel-btn"
            onClick={() => navigate("/admin/performances")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="performance-submit-btn"
            disabled={submitting || loadingEmployees || !evaluator}
          >
            {submitting ? "Creating..." : "Create Evaluation"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePerformance;
