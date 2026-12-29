import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import api from "../../../api/axios";
import "./OnboardingTaskDetails.css";

function OnboardingTaskDetails() {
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

        const response = await api.get(`/onboarding-tasks/${id}`);
        setTask(response.data);
      } catch (err) {
        console.error("Failed to fetch onboarding task:", err);
        setError(
          err.response?.data?.message ||
            "The requested onboarding task could not be found."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatDateTime = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleString("en-GB");
  };

  const formatEnum = (value) => {
    if (!value) return "Not provided";

    return value
      .toLowerCase()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "completed";
      case "IN_PROGRESS":
        return "in-progress";
      case "OVERDUE":
        return "overdue";
      case "PENDING":
        return "pending";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="onboarding-details-page">
        <p>Loading onboarding task details...</p>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="onboarding-details-page">
        <h2>Onboarding Task Not Found</h2>
        <p>{error || "The requested task could not be found."}</p>

        <button onClick={() => navigate("/manager/onboarding-tasks")}>
          <ArrowLeft size={17} />
          Back to Tasks
        </button>
      </div>
    );
  }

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
          <ArrowLeft size={17} />
          Back to Tasks
        </button>
      </div>

      <div className="onboarding-details-card">
        <div className="onboarding-details-title">
          <div>
            <h2>{task.title || "Untitled Task"}</h2>
            <span>Task ID: {task.id}</span>
          </div>

          <span
            className={`onboarding-status ${getStatusClass(task.status)}`}
          >
            {formatEnum(task.status)}
          </span>
        </div>

        <div className="onboarding-details-grid">
          <div className="onboarding-detail-item">
            <span>Employee Name</span>
            <strong>{task.employeeName || "Not assigned"}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Employee ID</span>
            <strong>{task.employeeId ?? "—"}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Assigned By</span>
            <strong>{task.assignedByName || "Not provided"}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Assigned By ID</span>
            <strong>{task.assignedById ?? "—"}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Task Type</span>
            <strong>{formatEnum(task.type)}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Due Date</span>
            <strong>{formatDate(task.dueDate)}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Completed Date</span>
            <strong>{formatDate(task.completedDate)}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Created At</span>
            <strong>{formatDateTime(task.createdAt)}</strong>
          </div>

          <div className="onboarding-detail-item">
            <span>Last Updated</span>
            <strong>{formatDateTime(task.updatedAt)}</strong>
          </div>
        </div>

        <div className="onboarding-description">
          <h3>Task Description</h3>
          <p>{task.description || "No description provided."}</p>
        </div>
      </div>
    </div>
  );
}

export default OnboardingTaskDetails;
