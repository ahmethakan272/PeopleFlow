
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Eye, Edit, ClipboardList } from "lucide-react";
import { getOnboardingTasks } from "./onboardingData";
import "./OnboardingTasks.css";

function OnboardingTasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setTasks(getOnboardingTasks());
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        task.employeeName.toLowerCase().includes(search) ||
        task.employeeId.toLowerCase().includes(search) ||
        task.taskTitle.toLowerCase().includes(search) ||
        task.department.toLowerCase().includes(search) ||
        task.assignedTo.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchTerm, statusFilter]);

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  const getPriorityClass = (priority) => {
    return priority.toLowerCase();
  };

  return (
    <div className="hr-onboarding-page">
      <div className="hr-onboarding-header">
        <div>
          <h1>Onboarding Tasks</h1>
          <p>Manage and track employee onboarding activities.</p>
        </div>

        <button
          className="hr-onboarding-add-btn"
          onClick={() => navigate("/hr/onboarding-tasks/create")}
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="hr-onboarding-stats">
        <div className="hr-onboarding-stat-card">
          <div className="hr-onboarding-stat-icon">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="hr-onboarding-stat-card">
          <div className="hr-onboarding-stat-icon pending">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="hr-onboarding-stat-card">
          <div className="hr-onboarding-stat-icon progress">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{inProgressCount}</h2>
          </div>
        </div>

        <div className="hr-onboarding-stat-card">
          <div className="hr-onboarding-stat-icon completed">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>
        </div>
      </div>

      <div className="hr-onboarding-toolbar">
        <div className="hr-onboarding-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search employee, task, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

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

      <div className="hr-onboarding-table-container">
        <table className="hr-onboarding-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Employee</th>
              <th>Department</th>
              <th>Assigned To</th>
              <th>Due Date</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div className="hr-onboarding-task-name">
                      <strong>{task.taskTitle}</strong>
                      <small>{task.id}</small>
                    </div>
                  </td>

                  <td>
                    <div className="hr-onboarding-employee">
                      <strong>{task.employeeName}</strong>
                      <small>{task.employeeId}</small>
                    </div>
                  </td>

                  <td>{task.department}</td>
                  <td>{task.assignedTo}</td>
                  <td>{task.dueDate}</td>

                  <td>
                    <span className={`hr-onboarding-priority ${getPriorityClass(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>

                  <td>
                    <span className={`hr-onboarding-status ${getStatusClass(task.status)}`}>
                      {task.status}
                    </span>
                  </td>

                  <td>
                    <div className="hr-onboarding-actions">
                      <button
                        title="View Details"
                        onClick={() => navigate(`/hr/onboarding-tasks/${task.id}`)}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit Task"
                        onClick={() => navigate(`/hr/onboarding-tasks/${task.id}/edit`)}
                      >
                        <Edit size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="hr-onboarding-empty">
                  No onboarding tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="hr-onboarding-results">
        Showing {filteredTasks.length} of {tasks.length} tasks
      </div>
    </div>
  );
}

export default OnboardingTasks;
