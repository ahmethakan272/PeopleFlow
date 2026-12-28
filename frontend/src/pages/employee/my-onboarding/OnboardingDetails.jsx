import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getOnboardingTaskById,
  updateOnboardingTaskStatus,
} from "./onboardingData";
import "./OnboardingDetails.css";

function OnboardingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);

  useEffect(() => {
    setTask(getOnboardingTaskById(id));
  }, [id]);

  const handleStatusChange = (newStatus) => {
    const updatedTasks = updateOnboardingTaskStatus(id, newStatus);
    const updatedTask = updatedTasks.find((item) => item.id === id);

    setTask(updatedTask);
  };

  if (!task) {
    return (
      <div className="onboarding-details-page">
        <div className="onboarding-details-not-found">
          <h2>Task Not Found</h2>
          <p>The requested onboarding task could not be found.</p>
          <button onClick={() => navigate("/employee/my-onboarding")}>
            Back to My Tasks
          </button>
        </div>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "onboarding-detail-completed";
      case "In Progress":
        return "onboarding-detail-progress";
      case "Pending":
        return "onboarding-detail-pending";
      default:
        return "";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "onboarding-detail-high";
      case "Medium":
        return "onboarding-detail-medium";
      case "Low":
        return "onboarding-detail-low";
      default:
        return "";
    }
  };

  return (
    <div className="onboarding-details-page">
      <div className="onboarding-details-header">
        <div>
          <button
            className="onboarding-back-button"
            onClick={() => navigate("/employee/my-onboarding")}
          >
            ← Back to My Tasks
          </button>

          <h1>{task.title}</h1>
          <p>View your onboarding task information and status.</p>
        </div>

        <span
          className={`onboarding-detail-status ${getStatusClass(task.status)}`}
        >
          {task.status}
        </span>
      </div>

      <div className="onboarding-details-grid">
        <div className="onboarding-detail-card">
          <span>Task ID</span>
          <h3>{task.id}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Category</span>
          <h3>{task.category}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Assigned By</span>
          <h3>{task.assignedBy}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Assigned Date</span>
          <h3>{task.assignedDate}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Due Date</span>
          <h3>{task.dueDate}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Priority</span>
          <h3>
            <span
              className={`onboarding-detail-priority ${getPriorityClass(
                task.priority
              )}`}
            >
              {task.priority}
            </span>
          </h3>
        </div>
      </div>

      <div className="onboarding-detail-card onboarding-description-card">
        <h2>Task Description</h2>
        <p>{task.description}</p>
      </div>

      <div className="onboarding-detail-card onboarding-action-card">
        <div>
          <h2>Update Task Status</h2>
          <p>
            Change the status when you start or complete this task.
          </p>
        </div>

        <div className="onboarding-action-buttons">
          <button
            className="onboarding-start-button"
            disabled={task.status !== "Pending"}
            onClick={() => handleStatusChange("In Progress")}
          >
            Start Task
          </button>

          <button
            className="onboarding-complete-button"
            disabled={task.status === "Completed"}
            onClick={() => handleStatusChange("Completed")}
          >
            Mark as Completed
          </button>
        </div>
      </div>
    </div>
  );
}

export default OnboardingDetails;