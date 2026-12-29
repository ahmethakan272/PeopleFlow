import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Trainings.css";

function Trainings() {
  const navigate = useNavigate();

  const [trainings, setTrainings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTrainings();
  }, []);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      setError("");

      const managerResponse = await api.get("/employees/me");
      const manager = managerResponse.data;

      if (!manager?.departmentId) {
        setTrainings([]);
        setError("Department information not found.");
        return;
      }

      const employeesResponse = await api.get(
        `/employees/department/${manager.departmentId}`
      );

      const employees = Array.isArray(employeesResponse.data)
        ? employeesResponse.data
        : [];

      const employeeIds = new Set(
        employees.map((employee) => employee.id)
      );

      const trainingsResponse = await api.get("/trainings");

      const allTrainings = Array.isArray(trainingsResponse.data)
        ? trainingsResponse.data
        : [];

      const departmentTrainings = allTrainings.filter((training) =>
        employeeIds.has(training.employeeId)
      );

      setTrainings(departmentTrainings);
    } catch (err) {
      console.error("Trainings fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Training programs could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "PLANNED":
        return "Upcoming";
      case "IN_PROGRESS":
        return "Ongoing";
      case "COMPLETED":
        return "Completed";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "completed";
      case "IN_PROGRESS":
        return "ongoing";
      case "PLANNED":
        return "upcoming";
      default:
        return "";
    }
  };

  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (training.title || "").toLowerCase().includes(searchText) ||
        (training.instructor || "").toLowerCase().includes(searchText) ||
        String(training.id).toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || training.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [trainings, search, statusFilter]);

  const stats = {
    total: trainings.length,
    ongoing: trainings.filter((t) => t.status === "IN_PROGRESS").length,
    upcoming: trainings.filter((t) => t.status === "PLANNED").length,
    completed: trainings.filter((t) => t.status === "COMPLETED").length,
  };

  return (
    <div className="manager-trainings-page">
      <div className="page-header">
        <div>
          <h1>Training Programs</h1>
          <p>View your team's training programs and participation details.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="training-stats">
        <div className="training-stat-card">
          <span>Total Trainings</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="training-stat-card">
          <span>Ongoing</span>
          <strong>{stats.ongoing}</strong>
        </div>
        <div className="training-stat-card">
          <span>Upcoming</span>
          <strong>{stats.upcoming}</strong>
        </div>
        <div className="training-stat-card">
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>
      </div>

      <div className="training-filters">
        <input
          type="text"
          placeholder="Search by title, instructor or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="PLANNED">Upcoming</option>
          <option value="IN_PROGRESS">Ongoing</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div className="training-table-container">
        <table className="training-table">
          <thead>
            <tr>
              <th>Training ID</th>
              <th>Training Title</th>
              <th>Provider</th>
              <th>Instructor</th>
              <th>Employee</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" className="training-empty">
                  Loading training programs...
                </td>
              </tr>
            ) : filteredTrainings.length > 0 ? (
              filteredTrainings.map((training) => (
                <tr key={training.id}>
                  <td>{training.id}</td>
                  <td>{training.title}</td>
                  <td>{training.provider || "-"}</td>
                  <td>{training.instructor || "-"}</td>
                  <td>{training.employeeName || "-"}</td>
                  <td>{training.startDate || "-"}</td>
                  <td>{training.endDate || "-"}</td>
                  <td>
                    <span
                      className={`training-status ${getStatusClass(
                        training.status
                      )}`}
                    >
                      {getStatusLabel(training.status)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="training-view-btn"
                      onClick={() =>
                        navigate(`/manager/trainings/${training.id}`)
                      }
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="training-empty">
                  No training programs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Trainings;
