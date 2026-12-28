
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { addOnboardingTask, getOnboardingTasks } from "./onboardingData";
import "./OnboardingForm.css";

function CreateOnboardingTask() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    taskTitle: "",
    description: "",
    assignedTo: "",
    dueDate: "",
    completedDate: "",
    priority: "Medium",
    status: "Pending"
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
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

    if (
      formData.status === "Completed" &&
      !formData.completedDate
    ) {
      setError("Please enter the completion date.");
      return;
    }

    if (
      formData.completedDate &&
      formData.completedDate < formData.dueDate
    ) {
      // Early completion is allowed.
    }

    const tasks = getOnboardingTasks();

    const duplicate = tasks.some(
      (task) =>
        task.employeeId.toLowerCase() === formData.employeeId.trim().toLowerCase() &&
        task.taskTitle.toLowerCase() === formData.taskTitle.trim().toLowerCase()
    );

    if (duplicate) {
      setError("This task already exists for this employee.");
      return;
    }

    addOnboardingTask({
      ...formData,
      employeeId: formData.employeeId.trim(),
      employeeName: formData.employeeName.trim(),
      taskTitle: formData.taskTitle.trim(),
      assignedTo: formData.assignedTo.trim(),
      completedDate:
        formData.status === "Completed" ? formData.completedDate : ""
    });

    navigate("/hr/onboarding-tasks");
  };

  return (
    <div className="hr-onboarding-form-page">
      <div className="hr-onboarding-form-header">
        <button
          type="button"
          className="hr-onboarding-back-btn"
          onClick={() => navigate("/hr/onboarding-tasks")}
        >
          <ArrowLeft size={18} />
          Back to Tasks
        </button>

        <div>
          <h1>Create Onboarding Task</h1>
          <p>Create a new task for an employee onboarding process.</p>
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
                placeholder="e.g. EMP-009"
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Employee Name *</label>
              <input
                name="employeeName"
                value={formData.employeeName}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Enter department"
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
                placeholder="Enter task title"
                required
              />
            </div>

            <div className="hr-onboarding-field">
              <label>Assigned To *</label>
              <input
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                placeholder="Enter responsible person"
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
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the onboarding task..."
                rows="4"
              />
            </div>
          </div>
        </div>

        <div className="hr-onboarding-form-actions">
          <button
            type="button"
            className="hr-onboarding-cancel-btn"
            onClick={() => navigate("/hr/onboarding-tasks")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-onboarding-save-btn">
            <Save size={17} />
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateOnboardingTask;
