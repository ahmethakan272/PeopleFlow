import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./MyTrainings.css";

function MyTrainings() {
  const navigate = useNavigate();

  const [trainings, setTrainings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrainings = async () => {
      try {
        setLoading(true);
        setError("");

        const employeeResponse = await api.get("/employees/me");
        const employeeId = employeeResponse.data.id;

        const trainingsResponse = await api.get(
          `/trainings/employee/${employeeId}`
        );

        setTrainings(
          Array.isArray(trainingsResponse.data)
            ? trainingsResponse.data
            : []
        );
      } catch (err) {
        console.error("Trainings could not be loaded:", err);
        setError("Trainings could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrainings();
  }, []);

  const getDisplayStatus = (status) => {
    switch (status) {
      case "COMPLETED":
        return "Completed";
      case "IN_PROGRESS":
        return "In Progress";
      case "PLANNED":
        return "Upcoming";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status || "Unknown";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "training-status-completed";
      case "IN_PROGRESS":
        return "training-status-progress";
      case "PLANNED":
        return "training-status-upcoming";
      default:
        return "";
    }
  };

  const stats = {
    total: trainings.length,
    completed: trainings.filter(
      (training) => training.status === "COMPLETED"
    ).length,
    inProgress: trainings.filter(
      (training) => training.status === "IN_PROGRESS"
    ).length,
    upcoming: trainings.filter(
      (training) => training.status === "PLANNED"
    ).length,
  };

  const filteredTrainings = trainings.filter((training) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (training.title || "").toLowerCase().includes(search) ||
      (training.provider || "").toLowerCase().includes(search) ||
      (training.instructor || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || training.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="my-trainings-page">
      <div className="trainings-header">
        <div>
          <h1>My Trainings</h1>
          <p>Track your training programs and learning progress.</p>
        </div>
      </div>

      <div className="trainings-stats">
        <div className="training-stat-card">
          <span>Total Trainings</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="training-stat-card">
          <span>Completed</span>
          <h2>{stats.completed}</h2>
        </div>

        <div className="training-stat-card">
          <span>In Progress</span>
          <h2>{stats.inProgress}</h2>
        </div>

        <div className="training-stat-card">
          <span>Upcoming</span>
          <h2>{stats.upcoming}</h2>
        </div>
      </div>

      <div className="trainings-content">
        <div className="trainings-list-header">
          <h2>Training History</h2>

          <div className="trainings-filters">
            <input
              type="text"
              placeholder="Search trainings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="COMPLETED">Completed</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="PLANNED">Upcoming</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="trainings-empty">Loading trainings...</div>
        ) : error ? (
          <div className="trainings-empty">{error}</div>
        ) : filteredTrainings.length === 0 ? (
          <div className="trainings-empty">
            No training records found.
          </div>
        ) : (
          <div className="trainings-table-wrapper">
            <table className="trainings-table">
              <thead>
                <tr>
                  <th>Training</th>
                  <th>Provider</th>
                  <th>Instructor</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTrainings.map((training) => (
                  <tr key={training.id}>
                    <td className="training-title-cell">
                      {training.title}
                    </td>
                    <td>{training.provider || "-"}</td>
                    <td>{training.instructor || "-"}</td>
                    <td>{training.startDate || "-"}</td>
                    <td>{training.endDate || "-"}</td>
                    <td>
                      {training.durationHours != null
                        ? `${training.durationHours} hours`
                        : "-"}
                    </td>
                    <td>
                      <span
                        className={`training-status ${getStatusClass(
                          training.status
                        )}`}
                      >
                        {getDisplayStatus(training.status)}
                      </span>
                    </td>
                    <td>
                      <button
                        className="training-view-button"
                        onClick={() =>
                          navigate(`/employee/my-trainings/${training.id}`)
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

export default MyTrainings;