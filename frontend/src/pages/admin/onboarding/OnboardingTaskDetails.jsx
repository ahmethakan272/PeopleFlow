import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./OnboardingDetails.css";

const typeLabels = {
  ONBOARDING: "Onboarding",
  OFFBOARDING: "Offboarding",
};

const statusLabels = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString();
};

const formatDateTime = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleString();
};

function OnboardingTaskDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { roles } = useAuth();

  const canManage =
    roles.includes("ADMIN") || roles.includes("HR");

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`/onboarding-tasks/${id}`);
        setTask(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Onboarding task could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  if (loading) {
    return (
      <div className="onboarding-details-page">
        <p>Loading task...</p>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="onboarding-details-page">
        <p>{error || "Task not found."}</p>
        <button
          className="onboarding-back-btn"
          onClick={() => navigate("/admin/onboarding-tasks")}
        >
          <ArrowLeft size={18} /> Back to Tasks
        </button>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  const overdue =
    task.status !== "COMPLETED" &&
    task.status !== "CANCELLED" &&
    task.dueDate < today;

  return (
    <div className="onboarding-details-page">
      <div className="onboarding-details-header">
        <button
          className="onboarding-back-btn"
          onClick={() => navigate("/admin/onboarding-tasks")}
        >
          <ArrowLeft size={18} /> Back to Tasks
        </button>

        <div className="onboarding-details-title-row">
          <div>
            <h1>Task Details</h1>
            <p>View onboarding task information.</p>
          </div>

          {canManage && (
            <button
              className="onboarding-edit-btn"
              onClick={() =>
                navigate(`/admin/onboarding-tasks/${id}/edit`)
              }
            >
              <Pencil size={17} /> Edit Task
            </button>
          )}
        </div>
      </div>

      <div className="onboarding-details-card">
        <div className="onboarding-details-card-heading">
          <div>
            <span>Task Title</span>
            <h2>{task.title}</h2>
          </div>

          <span
            className={`onboarding-status ${
              task.status?.toLowerCase() || ""
            }`}
          >
            {statusLabels[task.status] || task.status}
          </span>
        </div>

        <div className="onboarding-details-grid">
          <div>
            <span>Employee</span>
            <strong>{task.employeeName || "-"}</strong>
          </div>

          <div>
            <span>Employee ID</span>
            <strong>{task.employeeId ?? "-"}</strong>
          </div>

          <div>
            <span>Task Type</span>
            <strong>{typeLabels[task.type] || task.type}</strong>
          </div>

          <div>
            <span>Assigned By</span>
            <strong>{task.assignedByName || "-"}</strong>
          </div>

          <div>
            <span>Assigned By ID</span>
            <strong>{task.assignedById ?? "-"}</strong>
          </div>

          <div>
            <span>Due Date</span>
            <strong>{formatDate(task.dueDate)}</strong>
            {overdue && (
              <small className="onboarding-detail-overdue">
                Overdue
              </small>
            )}
          </div>

          <div>
            <span>Completed Date</span>
            <strong>{formatDate(task.completedDate)}</strong>
          </div>

          <div className="onboarding-detail-description">
            <span>Description</span>
            <p>{task.description || "-"}</p>
          </div>

          <div>
            <span>Created At</span>
            <strong>{formatDateTime(task.createdAt)}</strong>
          </div>

          <div>
            <span>Updated At</span>
            <strong>{formatDateTime(task.updatedAt)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnboardingTaskDetails;

