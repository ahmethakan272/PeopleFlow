import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./MyOnboarding.css";

function MyOnboarding() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        const tasksResponse = await api.get(
          `/onboarding-tasks/employee/${employeeId}`
        );

        setTasks(
          Array.isArray(tasksResponse.data) ? tasksResponse.data : []
        );
      } catch (err) {
        console.error("Onboarding tasks could not be loaded:", err);
        setError("Onboarding tasks could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "COMPLETED").length,
    pending: tasks.filter((task) => task.status === "PENDING").length,
    inProgress: tasks.filter((task) => task.status === "IN_PROGRESS").length,
  }), [tasks]);

  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (task.title || "").toLowerCase().includes(search) ||
      (task.type || "").toLowerCase().includes(search) ||
      (task.assignedByName || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
        return status;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "onboarding-status-completed";
      case "IN_PROGRESS":
        return "onboarding-status-progress";
      case "PENDING":
        return "onboarding-status-pending";
      default:
        return "";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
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
          <h2>{stats.total}</h2>
        </div>

        <div className="onboarding-stat-card">
          <span>Completed</span>
          <h2>{stats.completed}</h2>
        </div>

        <div className="onboarding-stat-card">
          <span>Pending</span>
          <h2>{stats.pending}</h2>
        </div>

        <div className="onboarding-stat-card">
          <span>In Progress</span>
          <h2>{stats.inProgress}</h2>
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
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="onboarding-empty">
            Loading onboarding tasks...
          </div>
        ) : error ? (
          <div className="onboarding-empty">
            {error}
          </div>
        ) : filteredTasks.length === 0 ? (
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

                    <td>{task.type}</td>

                    <td>{task.assignedByName || "-"}</td>

                    <td>{formatDate(task.dueDate)}</td>

                    <td>
                      <span
                        className={`onboarding-status ${getStatusClass(
                          task.status
                        )}`}
                      >
                        {getStatusLabel(task.status)}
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
