import { useNavigate, useParams } from "react-router-dom";
import { getOnboardingTaskById } from "./onboardingTasksData";
import "./OnboardingTaskDetails.css";

function OnboardingTaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = getOnboardingTaskById(id);

  if (!task) {
    return (
      <div className="onboarding-details-page">
        <h2>Onboarding Task Not Found</h2>
        <button onClick={() => navigate("/manager/onboarding-tasks")}>
          Back to Tasks
        </button>
      </div>
    );
  }

  const statusClass = task.status.toLowerCase().replace(" ", "-");

  return (
    <div className="onboarding-details-page">
      <div className="onboarding-details-header">
        <div>
          <h1>Onboarding Task Details</h1>
          <p>View task information and assigned employee details.</p>
        </div>

        <button
          className="onboarding-back-btn"
          onClick={() => navigate("/manager/onboarding-tasks")}
        >
          Back to Tasks
        </button>
      </div>

      <div className="onboarding-details-card">
        <div className="onboarding-details-title">
          <div>
            <h2>{task.title}</h2>
            <span>{task.id}</span>
          </div>

          <span className={`onboarding-status ${statusClass}`}>
            {task.status}
          </span>
        </div>

        <div className="onboarding-details-grid">
          <div className="onboarding-detail-item">
            <span>Employee Name</span>
            <strong>{task.employeeName}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Employee ID</span>
            <strong>{task.employeeId}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Department</span>
            <strong>{task.department}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Assigned By</span>
            <strong>{task.assignedBy}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Task Type</span>
            <strong>{task.taskType}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Assigned Date</span>
            <strong>{task.assignedDate}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Due Date</span>
            <strong>{task.dueDate}</strong>
          </div>
        </div>

        <div className="onboarding-description">
          <h3>Task Description</h3>
          <p>{task.description}</p>
        </div>
      </div>
    </div>
  );
}

export default OnboardingTaskDetails;