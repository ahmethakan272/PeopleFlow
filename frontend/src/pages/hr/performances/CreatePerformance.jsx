
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  addPerformance,
  getPerformances,
  getPerformanceRating,
} from "./performanceData";
import "./PerformanceForm.css";

function CreatePerformance() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    position: "",
    reviewer: "",
    reviewPeriod: "Q4 2026",
    reviewDate: new Date().toISOString().slice(0, 10),
    score: "0",
    goals: "",
    achievements: "",
    strengths: "",
    improvements: "",
    comments: "",
    status: "Pending",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.employeeId.trim() ||
      !form.employeeName.trim() ||
      !form.department.trim() ||
      !form.position.trim() ||
      !form.reviewer.trim() ||
      !form.reviewPeriod.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const score = Number(form.score);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
      setError("Score must be between 0 and 100.");
      return;
    }

    if (form.status === "Completed" && score === 0) {
      setError("A completed evaluation must have a score greater than 0.");
      return;
    }

    const duplicate = getPerformances().some(
      (item) =>
        item.employeeId === form.employeeId &&
        item.reviewPeriod === form.reviewPeriod
    );

    if (duplicate) {
      setError("An evaluation already exists for this employee and review period.");
      return;
    }

    addPerformance({
      ...form,
      score,
      rating: form.status === "Completed"
        ? getPerformanceRating(score)
        : "Not Rated",
    });

    navigate("/hr/performances");
  };

  return (
    <div className="hr-performance-form-page">
      <button
        className="hr-performance-form-back"
        onClick={() => navigate("/hr/performances")}
      >
        <ArrowLeft size={18} />
        Back to Performances
      </button>

      <div className="hr-performance-form-heading">
        <h1>Create Performance Evaluation</h1>
        <p>Create a new employee performance review.</p>
      </div>

      <form className="hr-performance-form-card" onSubmit={handleSubmit}>
        {error && (
          <div className="hr-performance-form-error">{error}</div>
        )}

        <h3>Employee Information</h3>

        <div className="hr-performance-form-grid">
          <label>
            Employee ID *
            <input
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              placeholder="EMP-001"
              required
            />
          </label>

          <label>
            Employee Name *
            <input
              name="employeeName"
              value={form.employeeName}
              onChange={handleChange}
              placeholder="Employee name"
              required
            />
          </label>

          <label>
            Department *
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="Department"
              required
            />
          </label>

          <label>
            Position *
            <input
              name="position"
              value={form.position}
              onChange={handleChange}
              placeholder="Position"
              required
            />
          </label>

          <label>
            Reviewer *
            <input
              name="reviewer"
              value={form.reviewer}
              onChange={handleChange}
              placeholder="Reviewer name"
              required
            />
          </label>

          <label>
            Review Period *
            <input
              name="reviewPeriod"
              value={form.reviewPeriod}
              onChange={handleChange}
              placeholder="Q4 2026"
              required
            />
          </label>

          <label>
            Review Date *
            <input
              type="date"
              name="reviewDate"
              value={form.reviewDate}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <h3>Performance Evaluation</h3>

        <div className="hr-performance-form-grid">
          <label>
            Score (0–100)
            <input
              type="number"
              name="score"
              min="0"
              max="100"
              value={form.score}
              onChange={handleChange}
            />
          </label>

          <label>
            Status *
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </label>
        </div>

        <h3>Evaluation Notes</h3>

        <label className="hr-performance-form-full">
          Goals
          <textarea
            name="goals"
            value={form.goals}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <label className="hr-performance-form-full">
          Achievements
          <textarea
            name="achievements"
            value={form.achievements}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <label className="hr-performance-form-full">
          Strengths
          <textarea
            name="strengths"
            value={form.strengths}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <label className="hr-performance-form-full">
          Areas for Improvement
          <textarea
            name="improvements"
            value={form.improvements}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <label className="hr-performance-form-full">
          Reviewer Comments
          <textarea
            name="comments"
            value={form.comments}
            onChange={handleChange}
            rows="3"
          />
        </label>

        <div className="hr-performance-form-actions">
          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/hr/performances")}
          >
            Cancel
          </button>

          <button type="submit" className="primary">
            <Save size={17} />
            Save Evaluation
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePerformance;
