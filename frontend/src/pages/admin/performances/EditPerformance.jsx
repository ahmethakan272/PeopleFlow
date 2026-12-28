import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../../../api/axios";
import "./PerformanceForm.css";

const scoreFields = [
  { name: "productivityScore", label: "Productivity" },
  { name: "workQualityScore", label: "Work Quality" },
  { name: "teamworkScore", label: "Teamwork" },
  { name: "communicationScore", label: "Communication" },
  { name: "responsibilityScore", label: "Responsibility" },
  { name: "problemSolvingScore", label: "Problem Solving" },
  { name: "disciplineScore", label: "Discipline" },
];

function EditPerformance() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [employeeName, setEmployeeName] = useState("");
  const [employeeNumber, setEmployeeNumber] = useState("");
  const [evaluatorName, setEvaluatorName] = useState("");
  const [evaluatorNumber, setEvaluatorNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluation = async () => {
      try {
        const response = await api.get(`/performance-evaluations/${id}`);
        const evaluation = response.data;

        setForm({
          evaluationPeriod: evaluation.evaluationPeriod,
          evaluationDate: evaluation.evaluationDate,
          productivityScore: evaluation.productivityScore,
          workQualityScore: evaluation.workQualityScore,
          teamworkScore: evaluation.teamworkScore,
          communicationScore: evaluation.communicationScore,
          responsibilityScore: evaluation.responsibilityScore,
          problemSolvingScore: evaluation.problemSolvingScore,
          disciplineScore: evaluation.disciplineScore,
          comment: evaluation.comment || "",
          strengths: evaluation.strengths || "",
          areasForImprovement: evaluation.areasForImprovement || "",
          periodStartDate: evaluation.periodStartDate,
          periodEndDate: evaluation.periodEndDate,
        });

        setEmployeeName(evaluation.employeeName || "");
        setEmployeeNumber(evaluation.employeeNumber || "");
        setEvaluatorName(evaluation.evaluatorName || "");
        setEvaluatorNumber(evaluation.evaluatorNumber || "");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Performance evaluation could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluation();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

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
      await api.put(`/performance-evaluations/${id}`, payload);
      navigate("/admin/performances");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Performance evaluation could not be updated."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="performance-form-page">Loading evaluation...</div>;
  }

  if (!form) {
    return (
      <div className="performance-form-page">
        <p className="performance-form-error">
          {error || "Performance evaluation not found."}
        </p>
        <button
          className="performance-back-btn"
          onClick={() => navigate("/admin/performances")}
        >
          Back to Evaluations
        </button>
      </div>
    );
  }

  return (
    <div className="performance-form-page">
      <div className="performance-form-header">
        <div>
          <h1>Edit Performance Evaluation</h1>
          <p>Update employee performance evaluation details.</p>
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
            <input
              value={`${employeeName} (${employeeNumber})`}
              readOnly
            />
          </div>

          <div className="performance-form-group">
            <label>Evaluator</label>
            <input
              value={`${evaluatorName} (${evaluatorNumber})`}
              readOnly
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
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPerformance;
