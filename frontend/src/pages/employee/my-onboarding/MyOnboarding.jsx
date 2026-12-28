import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getOnboardingTasks,
  getOnboardingStats,
} from "./onboardingData";
import "./MyOnboarding.css";

function MyOnboarding() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setTasks(getOnboardingTasks());
    setStats(getOnboardingStats());
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.category.toLowerCase().includes(search) ||
      task.assignedBy.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "onboarding-status-completed";
      case "In Progress":
        return "onboarding-status-progress";
      case "Pending":
        return "onboarding-status-pending";
      default:
        return "";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "onboarding-priority-high";
      case "Medium":
        return "onboarding-priority-medium";
      case "Low":
        return "onboarding-priority-low";
      default:
        return "";
    }
  };

  return (
    <div className="my-onboarding-page">
      <div className="onboarding-header">
        <div>
          <h1>My Onboarding Tasks</h1>
          <p>View and track your onboarding responsibilities.</p>
        </div>
      </div>

      <div className="onboarding-stats">
        <div className="onboarding-stat-card">
          <span>Total Tasks</span>
          <h2>{stats.total || 0}</h2>
        </div>

        <div className="onboarding-stat-card">
          <span>Completed</span>
          <h2>{stats.completed || 0}</h2>
        </div>

        <div className="onboarding-stat-card">
          <span>Pending</span>
          <h2>{stats.pending || 0}</h2>
        </div>

        <div className="onboarding-stat-card">
          <span>In Progress</span>
          <h2>{stats.inProgress || 0}</h2>
        </div>
      </div>

      <div className="onboarding-content">
        <div className="onboarding-list-header">
          <h2>My Tasks</h2>

          <div className="onboarding-filters">
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="onboarding-empty">
            No onboarding tasks found.
          </div>
        ) : (
          <div className="onboarding-table-wrapper">
            <table className="onboarding-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Category</th>
                  <th>Assigned By</th>
                  <th>Due Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td className="onboarding-task-title">
                      {task.title}
                    </td>
                    <td>{task.category}</td>
                    <td>{task.assignedBy}</td>
                    <td>{task.dueDate}</td>
                    <td>
                      <span
                        className={`onboarding-priority ${getPriorityClass(
                          task.priority
                        )}`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`onboarding-status ${getStatusClass(
                          task.status
                        )}`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="onboarding-view-button"
                        onClick={() =>
                          navigate(`/employee/my-onboarding/${task.id}`)
                        }
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOnboarding;