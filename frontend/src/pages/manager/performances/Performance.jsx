import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getEvaluations,
  getPerformanceStats,
} from "./performanceData";
import "./Performance.css";

function Performance() {
  const navigate = useNavigate();

  const [evaluations] = useState(() => getEvaluations());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const filteredEvaluations = useMemo(() => {
    return evaluations.filter((evaluation) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        evaluation.employeeName.toLowerCase().includes(search) ||
        evaluation.employeeId.toLowerCase().includes(search) ||
        evaluation.position.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || evaluation.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        evaluation.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [evaluations, searchTerm, statusFilter, departmentFilter]);

  const stats = getPerformanceStats(filteredEvaluations);

  const departments = [
    "All",
    ...new Set(evaluations.map((item) => item.department)),
  ];

  return (
    <div className="manager-performance-page">
      <div className="performance-header">
        <div>
          <h1>Performance Evaluations</h1>
          <p>Review and manage your team's performance evaluations.</p>
        </div>

        <button
          className="performance-create-button"
          onClick={() => navigate("/manager/performances/create")}
        >
          + New Evaluation
        </button>
      </div>

      <div className="performance-stats">
        <div className="performance-stat-card">
          <span>Total Evaluations</span>
          <strong>{stats.total}</strong>
        </div>

        <div className="performance-stat-card">
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>

        <div className="performance-stat-card">
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </div>

        <div className="performance-stat-card">
          <span>Average Score</span>
          <strong>{stats.averageScore}%</strong>
        </div>
      </div>

      <div className="performance-filters">
        <input
          type="text"
          placeholder="Search employee..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>

        <select
          value={departmentFilter}
          onChange={(event) => setDepartmentFilter(event.target.value)}
        >
          {departments.map((department) => (
            <option key={department} value={department}>
              {department === "All" ? "All Departments" : department}
            </option>
          ))}
        </select>
      </div>

      <div className="performance-table-container">
        <table className="performance-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Position</th>
              <th>Period</th>
              <th>Score</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredEvaluations.length > 0 ? (
              filteredEvaluations.map((evaluation) => (
                <tr key={evaluation.id}>
                  <td>
                    <strong>{evaluation.employeeName}</strong>
                    <small>{evaluation.employeeId}</small>
                  </td>
                  <td>{evaluation.department}</td>
                  <td>{evaluation.position}</td>
                  <td>{evaluation.evaluationPeriod}</td>
                  <td>
                    {evaluation.status === "Completed"
                      ? `${evaluation.score}%`
                      : "-"}
                  </td>
                  <td>
                    <span
                      className={`performance-status ${
                        evaluation.status === "Completed"
                          ? "completed"
                          : "pending"
                      }`}
                    >
                      {evaluation.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="performance-view-button"
                      onClick={() =>
                        navigate(`/manager/performances/${evaluation.id}`)
                      }
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="performance-empty">
                  No evaluations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Performance;