
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, ClipboardList, User, CalendarDays } from "lucide-react";
import { getOnboardingTaskById } from "./onboardingData";
import "./OnboardingTaskDetails.css";

function OnboardingTaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    setTask(getOnboardingTaskById(id));
  }, [id]);

  const getStatusClass = (status) =>
    status.toLowerCase().replaceAll(" ", "-");

  const getPriorityClass = (priority) =>
    priority.toLowerCase();

  if (!task) {
    return (
      <div className="hr-onboarding-details-page">
        <h2>Onboarding task not found.</h2>
        <button
          className="hr-onboarding-detail-back"
          onClick={() => navigate("/hr/onboarding-tasks")}
        >
          <ArrowLeft size={18} />
          Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="hr-onboarding-details-page">
      <div className="hr-onboarding-details-header">
        <button
          className="hr-onboarding-detail-back"
          onClick={() => navigate("/hr/onboarding-tasks")}
        >
          <ArrowLeft size={18} />
          Back to Tasks
        </button>

        <div className="hr-onboarding-details-heading">
          <div>
            <h1>Onboarding Task Details</h1>
            <p>View complete information about this task.</p>
          </div>

          <button
            className="hr-onboarding-detail-edit"
            onClick={() => navigate(`/hr/onboarding-tasks/${id}/edit`)}
          >
            <Edit size={17} />
            Edit Task
          </button>
        </div>
      </div>

      <div className="hr-onboarding-detail-summary">
        <div className="hr-onboarding-detail-main-icon">
          <ClipboardList size={28} />
        </div>

        <div className="hr-onboarding-detail-main-info">
          <h2>{task.taskTitle}</h2>
          <span>{task.id}</span>
        </div>

        <div className="hr-onboarding-detail-badges">
          <span className={`hr-onboarding-status ${getStatusClass(task.status)}`}>
            {task.status}
          </span>
          <span className={`hr-onboarding-priority ${getPriorityClass(task.priority)}`}>
            {task.priority} Priority
          </span>
        </div>
      </div>

      <div className="hr-onboarding-detail-grid">
        <section className="hr-onboarding-detail-card">
          <div className="hr-onboarding-detail-card-title">
            <User size={19} />
            <h3>Employee Information</h3>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Employee Name</span>
            <strong>{task.employeeName}</strong>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Employee ID</span>
            <strong>{task.employeeId}</strong>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Department</span>
            <strong>{task.department}</strong>
          </div>
        </section>

        <section className="hr-onboarding-detail-card">
          <div className="hr-onboarding-detail-card-title">
            <CalendarDays size={19} />
            <h3>Task Information</h3>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Assigned To</span>
            <strong>{task.assignedTo}</strong>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Due Date</span>
            <strong>{task.dueDate}</strong>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Completed Date</span>
            <strong>{task.completedDate || "Not completed"}</strong>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Priority</span>
            <strong>{task.priority}</strong>
          </div>

          <div className="hr-onboarding-detail-row">
            <span>Status</span>
            <strong>{task.status}</strong>
          </div>
        </section>

        <section className="hr-onboarding-detail-card full">
          <div className="hr-onboarding-detail-card-title">
            <ClipboardList size={19} />
            <h3>Description</h3>
          </div>

          <p className="hr-onboarding-detail-description">
            {task.description || "No description provided."}
          </p>
        </section>
      </div>
    </div>
  );
}

export default OnboardingTaskDetails;
