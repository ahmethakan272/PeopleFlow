import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEvaluation } from "./performanceData";
import "./CreateEvaluation.css";

function CreateEvaluation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    position: "",
    evaluationPeriod: "",
    evaluationDate: new Date().toISOString().split("T")[0],
    reviewer: "Manager",
    score: "",
    strengths: "",
    improvements: "",
    comments: "",
    status: "Completed",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.employeeId.trim() ||
      !formData.employeeName.trim() ||
      !formData.department.trim() ||
      !formData.position.trim() ||
      !formData.evaluationPeriod.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (
      formData.status === "Completed" &&
      (formData.score === "" ||
        Number(formData.score) < 0 ||
        Number(formData.score) > 100)
    ) {
      alert("Please enter a score between 0 and 100.");
      return;
    }

    addEvaluation({
      ...formData,
      score: formData.status === "Completed" ? Number(formData.score) : 0,
    });

    alert("Performance evaluation created successfully!");
    navigate("/manager/performances");
  };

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

      <form className="evaluation-form" onSubmit={handleSubmit}>
        <h2>Employee Information</h2>

        <div className="evaluation-form-grid">
          <div className="evaluation-form-group">
            <label>Employee ID *</label>
            <input
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="e.g. EMP-001"
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label>Employee Name *</label>
            <input
              name="employeeName"
              value={formData.employeeName}
              onChange={handleChange}
              placeholder="Employee name"
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label>Department *</label>
            <input
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Department"
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label>Position *</label>
            <input
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="Position"
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label>Evaluation Period *</label>
            <input
              name="evaluationPeriod"
              value={formData.evaluationPeriod}
              onChange={handleChange}
              placeholder="e.g. 2026 Q4"
              required
            />
          </div>

          <div className="evaluation-form-group">
            <label>Evaluation Date *</label>
            <input
              type="date"
              name="evaluationDate"
              value={formData.evaluationDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <h2>Evaluation Details</h2>

        <div className="evaluation-form-grid">
          <div className="evaluation-form-group">
            <label>Score (0-100)</label>
            <input
              type="number"
              name="score"
              min="0"
              max="100"
              value={formData.score}
              onChange={handleChange}
              placeholder="Enter score"
              disabled={formData.status === "Pending"}
            />
          </div>

          <div className="evaluation-form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="evaluation-form-group">
          <label>Strengths</label>
          <textarea
            name="strengths"
            value={formData.strengths}
            onChange={handleChange}
            rows="3"
            placeholder="Employee's strengths..."
          />
        </div>

        <div className="evaluation-form-group">
          <label>Areas for Improvement</label>
          <textarea
            name="improvements"
            value={formData.improvements}
            onChange={handleChange}
            rows="3"
            placeholder="Areas that need improvement..."
          />
        </div>

        <div className="evaluation-form-group">
          <label>Comments</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            rows="3"
            placeholder="Additional comments..."
          />
        </div>

        <div className="evaluation-form-actions">
          <button
            type="button"
            className="evaluation-cancel-button"
            onClick={() => navigate("/manager/performances")}
          >
            Cancel
          </button>

          <button type="submit" className="evaluation-submit-button">
            Create Evaluation
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateEvaluation;