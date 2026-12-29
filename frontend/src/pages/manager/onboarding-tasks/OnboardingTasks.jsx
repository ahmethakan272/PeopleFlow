import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./OnboardingTasks.css";

function OnboardingTasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");

        // Manager profilini al
        const profileResponse = await api.get("/employees/me");
        const manager = profileResponse.data;

        if (!manager?.departmentId) {
          setTasks([]);
          setError("Your department information could not be found.");
          return;
        }

        // Manager'ın departmanındaki çalışanları al
        const employeesResponse = await api.get(
          `/employees/department/${manager.departmentId}`
        );

        const employees = Array.isArray(employeesResponse.data)
          ? employeesResponse.data
          : [];

        if (employees.length === 0) {
          setTasks([]);
          return;
        }

        // Departmandaki çalışanların ID'lerini al
        const employeeIds = new Set(
          employees.map((employee) => employee.id)
        );

        // Onboarding görevlerini al
        const response = await api.get("/onboarding-tasks");

        const allTasks = Array.isArray(response.data)
          ? response.data
          : [];

        // Sadece departmandaki çalışanların görevlerini göster
        const departmentTasks = allTasks.filter((task) =>
          employeeIds.has(task.employeeId)
        );

        setTasks(departmentTasks);
      } catch (err) {
        console.error("Failed to fetch onboarding tasks:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load onboarding tasks."
        );
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatEnum = (value) => {
    if (!value) return "—";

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

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (task.title || "").toLowerCase().includes(searchText) ||
        (task.employeeName || "").toLowerCase().includes(searchText) ||
        String(task.employeeId ?? "").toLowerCase().includes(searchText) ||
        String(task.id ?? "").toLowerCase().includes(searchText) ||
        (task.assignedByName || "").toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesType =
        typeFilter === "All" || task.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [tasks, search, statusFilter, typeFilter]);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter((task) => task.status === "PENDING").length,
      inProgress: tasks.filter((task) => task.status === "IN_PROGRESS").length,
      completed: tasks.filter((task) => task.status === "COMPLETED").length,
      overdue: tasks.filter((task) => task.status === "OVERDUE").length,
    };
  }, [tasks]);

  const statuses = [
    ...new Set(tasks.map((task) => task.status).filter(Boolean)),
  ];

  const types = [
    ...new Set(tasks.map((task) => task.type).filter(Boolean)),
  ];

  return (
    <div className="manager-onboarding-page">
      <div className="page-header">
        <div>
          <h1>Onboarding Tasks</h1>
          <p>View onboarding tasks assigned to your team members.</p>
        </div>
      </div>

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

      <div className="onboarding-stats">
        <div className="onboarding-stat-card">
          <span>Total Tasks</span>
          <strong>{stats.total}</strong>
        </div>

        <div className="onboarding-stat-card">
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </div>

        <div className="onboarding-stat-card">
          <span>In Progress</span>
          <strong>{stats.inProgress}</strong>
        </div>

        <div className="onboarding-stat-card">
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>

        <div className="onboarding-stat-card">
          <span>Overdue</span>
          <strong>{stats.overdue}</strong>
        </div>
      </div>

      <div className="onboarding-filters">
        <input
          type="text"
          placeholder="Search by task, employee or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {formatEnum(status)}
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Task Types</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {formatEnum(type)}
            </option>
          ))}
        </select>
      </div>

      <div className="onboarding-table-container">
        <table className="onboarding-table">
          <thead>
            <tr>
              <th>Task ID</th>
              <th>Task Title</th>
              <th>Employee</th>
              <th>Assigned By</th>
              <th>Task Type</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="onboarding-empty">
                  Loading onboarding tasks...
                </td>
              </tr>
            ) : filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>
                  <td>{task.title || "—"}</td>
                  <td>{task.employeeName || "—"}</td>
                  <td>{task.assignedByName || "—"}</td>
                  <td>{formatEnum(task.type)}</td>
                  <td>{formatDate(task.dueDate)}</td>
                  <td>
                    <span
                      className={`onboarding-status ${getStatusClass(
                        task.status
                      )}`}
                    >
                      {formatEnum(task.status)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="onboarding-view-btn"
                      onClick={() =>
                        navigate(`/manager/onboarding-tasks/${task.id}`)
                      }
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="onboarding-empty">
                  No onboarding tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OnboardingTasks;
