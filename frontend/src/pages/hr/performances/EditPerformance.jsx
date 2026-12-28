import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getPerformanceById,
  getPerformances,
  updatePerformance,
  getPerformanceRating,
} from "./performanceData";
import "./PerformanceForm.css";

function EditPerformance() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    position: "",
    reviewer: "",
    reviewPeriod: "",
    reviewDate: "",
    score: "",
    goals: "",
    achievements: "",
    strengths: "",
    improvements: "",
    comments: "",
    status: "Pending",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const performance = getPerformanceById(id);

    if (!performance) {
      setError("Performance evaluation not found.");
      setLoading(false);
      return;
    }

    setFormData({
      employeeId: performance.employeeId || "",
      employeeName: performance.employeeName || "",
      department: performance.department || "",
      position: performance.position || "",
      reviewer: performance.reviewer || "",
      reviewPeriod: performance.reviewPeriod || "",
      reviewDate: performance.reviewDate || "",
      score: performance.score ?? "",
      goals: performance.goals || "",
      achievements: performance.achievements || "",
      strengths: performance.strengths || "",
      improvements: performance.improvements || "",
      comments: performance.comments || "",
      status: performance.status || "Pending",
    });

    setLoading(false);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const requiredFields = [
      "employeeId",
      "employeeName",
      "department",
      "position",
      "reviewer",
      "reviewPeriod",
      "reviewDate",
    ];

    const missingField = requiredFields.some(
      (field) => !String(formData[field]).trim()
    );

    if (missingField) {
      setError("Please fill in all required fields.");
      return;
    }

    const score = Number(formData.score);

    if (formData.status === "Completed" && formData.score === "") {
      setError("A score is required for completed evaluations.");
      return;
    }

    if (formData.score !== "" && (score < 0 || score > 100)) {
      setError("Score must be between 0 and 100.");
      return;
    }

    if (formData.status === "Completed" && score <= 0) {
      setError("Completed evaluations must have a score greater than 0.");
      return;
    }

    const duplicate = getPerformances().some(
      (performance) =>
        performance.id !== id &&
        performance.employeeId === formData.employeeId &&
        performance.reviewPeriod === formData.reviewPeriod
    );

    if (duplicate) {
      setError("An evaluation already exists for this employee and period.");
      return;
    }

    const updatedData = {
      ...formData,
      score: formData.score === "" ? 0 : score,
      rating:
        formData.status === "Pending"
          ? "Not Rated"
          : getPerformanceRating(score),
    };

    updatePerformance(id, updatedData);
    navigate(`/hr/performances/${id}`);
  };

  if (loading) {
    return <div className="performance-form-page">Loading...</div>;
  }

  if (error && !formData.employeeId) {
    return (
      <div className="performance-form-page">
        <div className="performance-error">{error}</div>
        <button
          type="button"
          className="performance-cancel-btn"
          onClick={() => navigate("/hr/performances")}
        >
          Back to Performances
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
      </div>

      {error && <div className="performance-error">{error}</div>}

      <form className="performance-form" onSubmit={handleSubmit}>
        <div className="performance-form-section">
          <h3>Employee Information</h3>

          <div className="performance-form-grid">
            <div className="performance-form-group">
              <label>Employee ID *</label>
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="performance-form-group">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="performance-form-group">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="performance-form-group">
              <label>Position *</label>
              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="performance-form-section">
          <h3>Evaluation Details</h3>

          <div className="performance-form-grid">
            <div className="performance-form-group">
              <label>Reviewer *</label>
              <input
                name="reviewer"
                value={formData.reviewer}
                onChange={handleChange}
                required
              />
            </div>

            <div className="performance-form-group">
              <label>Review Period *</label>
              <input
                name="reviewPeriod"
                value={formData.reviewPeriod}
                onChange={handleChange}
                placeholder="e.g. Q4 2026"
                required
              />
            </div>

            <div className="performance-form-group">
              <label>Review Date *</label>
              <input
                type="date"
                name="reviewDate"
                value={formData.reviewDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="performance-form-group">
              <label>Score (0–100)</label>
              <input
                type="number"
                name="score"
                min="0"
                max="100"
                value={formData.score}
                onChange={handleChange}
              />
              <div className="performance-score-preview">
                Rating:{" "}
                {formData.status === "Pending"
                  ? "Not Rated"
                  : formData.score !== ""
                    ? getPerformanceRating(Number(formData.score))
                    : "Not Rated"}
              </div>
            </div>

            <div className="performance-form-group">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="performance-form-section">
          <h3>Performance Feedback</h3>

          <div className="performance-form-grid">
            <div className="performance-form-group full">
              <label>Goals</label>
              <textarea
                name="goals"
                value={formData.goals}
                onChange={handleChange}
              />
            </div>

            <div className="performance-form-group full">
              <label>Achievements</label>
              <textarea
                name="achievements"
                value={formData.achievements}
                onChange={handleChange}
              />
            </div>

            <div className="performance-form-group full">
              <label>Strengths</label>
              <textarea
                name="strengths"
                value={formData.strengths}
                onChange={handleChange}
              />
            </div>

            <div className="performance-form-group full">
              <label>Areas for Improvement</label>
              <textarea
                name="improvements"
                value={formData.improvements}
                onChange={handleChange}
              />
            </div>

            <div className="performance-form-group full">
              <label>Additional Comments</label>
              <textarea
                name="comments"
                value={formData.comments}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="performance-form-actions">
          <button
            type="button"
            className="performance-cancel-btn"
            onClick={() => navigate(`/hr/performances/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="performance-submit-btn">
            Update Evaluation
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPerformance;