import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOnboardingTasks, getOnboardingStats } from "./onboardingTasksData";
import "./OnboardingTasks.css";

function OnboardingTasks() {
  const navigate = useNavigate();
  const [tasks] = useState(getOnboardingTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchText) ||
        task.employeeName.toLowerCase().includes(searchText) ||
        task.employeeId.toLowerCase().includes(searchText) ||
        task.id.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesType =
        typeFilter === "All" || task.taskType === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [tasks, search, statusFilter, typeFilter]);

  const stats = getOnboardingStats(tasks);

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "completed";
      case "In Progress":
        return "in-progress";
      case "Overdue":
        return "overdue";
      case "Pending":
        return "pending";
      default:
        return "";
    }
  };

  return (
    <div className="manager-onboarding-page">
      <div className="page-header">
        <div>
          <h1>Onboarding Tasks</h1>
          <p>View onboarding tasks assigned to your team members.</p>
        </div>
      </div>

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
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Overdue">Overdue</option>
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Task Types</option>
          <option value="Orientation">Orientation</option>
          <option value="Technical">Technical</option>
          <option value="Documentation">Documentation</option>
          <option value="Training">Training</option>
        </select>
      </div>

      <div className="onboarding-table-container">
        <table className="onboarding-table">
          <thead>
            <tr>
              <th>Task ID</th>
              <th>Task Title</th>
              <th>Employee</th>
              <th>Department</th>
              <th>Assigned By</th>
              <th>Task Type</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.employeeName}</td>
                  <td>{task.department}</td>
                  <td>{task.assignedBy}</td>
                  <td>{task.taskType}</td>
                  <td>{task.dueDate}</td>
                  <td>
                    <span className={`onboarding-status ${getStatusClass(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="onboarding-view-btn"
                      onClick={() => navigate(`/manager/onboarding-tasks/${task.id}`)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="onboarding-empty">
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