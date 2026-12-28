
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getOnboardingTaskById,
  getOnboardingTasks,
  updateOnboardingTask
} from "./onboardingData";
import "./OnboardingForm.css";

function EditOnboardingTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const task = getOnboardingTaskById(id);

    if (task) {
      setFormData({
        ...task,
        completedDate: task.completedDate || ""
      });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "status" && value !== "Completed"
        ? { completedDate: "" }
        : {})
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.employeeId.trim() ||
      !formData.employeeName.trim() ||
      !formData.department.trim() ||
      !formData.taskTitle.trim() ||
      !formData.assignedTo.trim() ||
      !formData.dueDate
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.status === "Completed" && !formData.completedDate) {
      setError("Please enter the completion date.");
      return;
    }

    const tasks = getOnboardingTasks();

    const duplicate = tasks.some(
      (task) =>
        task.id !== id &&
        task.employeeId.toLowerCase() === formData.employeeId.trim().toLowerCase() &&
        task.taskTitle.toLowerCase() === formData.taskTitle.trim().toLowerCase()
    );

    if (duplicate) {
      setError("This task already exists for this employee.");
      return;
    }

    updateOnboardingTask(id, {
      ...formData,
      employeeId: formData.employeeId.trim(),
      employeeName: formData.employeeName.trim(),
      taskTitle: formData.taskTitle.trim(),
      assignedTo: formData.assignedTo.trim(),
      completedDate:
        formData.status === "Completed" ? formData.completedDate : ""
    });

    navigate(`/hr/onboarding-tasks/${id}`);
  };

  if (!formData) {
    return (
      <div className="hr-onboarding-form-page">
        <h2>Onboarding task not found.</h2>
        <button
          className="hr-onboarding-back-btn"
          onClick={() => navigate("/hr/onboarding-tasks")}
        >
          <ArrowLeft size={18} />
          Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="hr-onboarding-form-page">
      <div className="hr-onboarding-form-header">
        <button
          type="button"
          className="hr-onboarding-back-btn"
          onClick={() => navigate(`/hr/onboarding-tasks/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>

        <div>
          <h1>Edit Onboarding Task</h1>
          <p>Update the onboarding task information.</p>
        </div>
      </div>

      <form className="hr-onboarding-form" onSubmit={handleSubmit}>
        {error && (
          <div className="hr-onboarding-form-error">{error}</div>
        )}

        <div className="hr-onboarding-form-section">
          <h2>Employee Information</h2>

          <div className="hr-onboarding-form-grid">
            <div className="hr-onboarding-field">
              <label>Employee ID *</label>
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="hr-onboarding-form-section">
          <h2>Task Information</h2>

          <div className="hr-onboarding-form-grid">
            <div className="hr-onboarding-field full">
              <label>Task Title *</label>
              <input
                name="taskTitle"
                value={formData.taskTitle}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Assigned To *</label>
              <input
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Due Date *</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="hr-onboarding-field">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {formData.status === "Completed" && (
              <div className="hr-onboarding-field">
                <label>Completed Date *</label>
                <input
                  type="date"
                  name="completedDate"
                  value={formData.completedDate}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="hr-onboarding-field full">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                rows="4"
              />
            </div>
          </div>
        </div>

        <div className="hr-onboarding-form-actions">
          <button
            type="button"
            className="hr-onboarding-cancel-btn"
            onClick={() => navigate(`/hr/onboarding-tasks/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="hr-onboarding-save-btn">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditOnboardingTask;
