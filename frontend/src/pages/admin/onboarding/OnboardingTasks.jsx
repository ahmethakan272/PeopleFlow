import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./OnboardingTasks.css";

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

function OnboardingTasks() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/onboarding-tasks");
      setTasks(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Onboarding tasks could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const isOverdue = (task) =>
    task.status !== "COMPLETED" &&
    task.status !== "CANCELLED" &&
    task.dueDate < today;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchText = [
        task.title,
        task.employeeName,
        task.employeeId,
        task.assignedByName,
        task.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || task.status === statusFilter;

      const matchesType =
        typeFilter === "ALL" || task.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [tasks, search, statusFilter, typeFilter]);

  const stats = [
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: ClipboardList,
      color: "blue",
    },
    {
      label: "Completed",
      value: tasks.filter((task) => task.status === "COMPLETED").length,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "In Progress",
      value: tasks.filter((task) => task.status === "IN_PROGRESS").length,
      icon: Clock,
      color: "purple",
    },
    {
      label: "Overdue",
      value: tasks.filter(isOverdue).length,
      icon: AlertTriangle,
      color: "orange",
    },
  ];

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/onboarding-tasks/${id}`);

      setTasks((prev) =>
        prev.filter((task) => String(task.id) !== String(id))
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Onboarding task could not be deleted."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-header">
        <div>
          <h1>Onboarding Management</h1>
          <p>Manage employee onboarding tasks and progress.</p>
        </div>

        {canManage && (
          <button
            className="onboarding-primary-btn"
            onClick={() => navigate("/admin/onboarding-tasks/create")}
          >
            <Plus size={18} />
            Create Task
          </button>
        )}
      </div>

      <div className="onboarding-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="onboarding-stat-card" key={stat.label}>
              <div className={`onboarding-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <span>{stat.label}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="onboarding-toolbar">
        <div className="onboarding-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks or employees..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="ALL">All Types</option>
          <option value="ONBOARDING">Onboarding</option>
          <option value="OFFBOARDING">Offboarding</option>
        </select>
      </div>

      {error && (
        <div className="form-error">
          {error}
          <button type="button" onClick={fetchTasks}>
            Retry
          </button>
        </div>
      )}

      <div className="onboarding-table-card">
        <div className="onboarding-table-heading">
          <div>
            <h3>Onboarding Tasks</h3>
            <span>
              {loading ? "Loading..." : `${filteredTasks.length} tasks found`}
            </span>
          </div>
        </div>

        <div className="onboarding-table-wrapper">
          <table className="onboarding-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Employee</th>
                <th>Type</th>
                <th>Assigned By</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="onboarding-empty">
                    Loading onboarding tasks...
                  </td>
                </tr>
              ) : filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <div className="onboarding-task-cell">
                        <div className="onboarding-task-icon">
                          <ClipboardList size={19} />
                        </div>
                        <div>
                          <strong>{task.title}</strong>
                          <span>
                            {(task.description || "").length > 38
                              ? `${task.description.slice(0, 38)}...`
                              : task.description || "-"}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>{task.employeeName || "-"}</td>
                    <td>{typeLabels[task.type] || task.type}</td>
                    <td>{task.assignedByName || "-"}</td>

                    <td>
                      <span
                        className={
                          isOverdue(task) ? "onboarding-overdue-date" : ""
                        }
                      >
                        {formatDate(task.dueDate)}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`onboarding-status ${
                          task.status?.toLowerCase() || ""
                        }`}
                      >
                        {statusLabels[task.status] || task.status}
                      </span>

                      {isOverdue(task) && (
                        <span className="onboarding-overdue-label">
                          Overdue
                        </span>
                      )}
                    </td>

                    <td>
                      <div className="onboarding-actions">
                        <button
                          title="View details"
                          onClick={() =>
                            navigate(`/admin/onboarding-tasks/${task.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        {canManage && (
                          <button
                            title="Edit task"
                            onClick={() =>
                              navigate(
                                `/admin/onboarding-tasks/${task.id}/edit`
                              )
                            }
                          >
                            <Pencil size={17} />
                          </button>
                        )}

                        {isAdmin && (
                          <button
                            className="delete"
                            title="Delete task"
                            disabled={deletingId === task.id}
                            onClick={() => handleDelete(task.id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="onboarding-empty">
                    No onboarding tasks found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OnboardingTasks;

