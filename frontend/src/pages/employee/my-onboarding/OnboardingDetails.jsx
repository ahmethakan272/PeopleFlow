import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./OnboardingDetails.css";

function OnboardingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        const tasksResponse = await api.get(
          `/onboarding-tasks/employee/${employeeId}`
        );

        const employeeTasks = Array.isArray(tasksResponse.data)
          ? tasksResponse.data
          : [];

        const foundTask = employeeTasks.find(
          (item) => String(item.id) === String(id)
        );

        if (!foundTask) {
          setError("The requested onboarding task could not be found.");
          return;
        }

        setTask(foundTask);
      } catch (err) {
        console.error("Onboarding task could not be loaded:", err);
        setError("Onboarding task could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  const getStatusLabel = (status) => {
    switch (status) {
      case "COMPLETED":
        return "Completed";
      case "IN_PROGRESS":
        return "In Progress";
      case "PENDING":
        return "Pending";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status || "-";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "onboarding-detail-completed";
      case "IN_PROGRESS":
        return "onboarding-detail-progress";
      case "PENDING":
        return "onboarding-detail-pending";
      default:
        return "";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  if (loading) {
    return (
      <div className="onboarding-details-page">
        <div className="onboarding-details-not-found">
          <p>Loading task details...</p>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="onboarding-details-page">
        <div className="onboarding-details-not-found">
          <h2>Task Not Found</h2>
          <p>{error || "The requested onboarding task could not be found."}</p>
          <button onClick={() => navigate("/employee/my-onboarding")}>
            Back to My Tasks
          </button>
        </div>
      </div>
    );
  }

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
          {getStatusLabel(task.status)}
        </span>
      </div>

      <div className="onboarding-details-grid">
        <div className="onboarding-detail-card">
          <span>Task ID</span>
          <h3>{task.id}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Category</span>
          <h3>{task.type || "-"}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Assigned By</span>
          <h3>{task.assignedByName || "-"}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Assigned Date</span>
          <h3>{formatDate(task.createdAt)}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Due Date</span>
          <h3>{formatDate(task.dueDate)}</h3>
        </div>

        <div className="onboarding-detail-card">
          <span>Completed Date</span>
          <h3>{formatDate(task.completedDate)}</h3>
        </div>
      </div>

      <div className="onboarding-detail-card onboarding-description-card">
        <h2>Task Description</h2>
        <p>{task.description || "No description available."}</p>
      </div>
    </div>
  );
}

export default OnboardingDetails;
