import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTrainings,
  getTrainingStats,
} from "./trainingData";
import "./MyTrainings.css";

function MyTrainings() {
  const navigate = useNavigate();

  const [trainings, setTrainings] = useState([]);
  const [stats, setStats] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setTrainings(getTrainings());
    setStats(getTrainingStats());
  }, []);

  const filteredTrainings = trainings.filter((training) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      training.title.toLowerCase().includes(search) ||
      training.category.toLowerCase().includes(search) ||
      training.instructor.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || training.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "training-status-completed";
      case "In Progress":
        return "training-status-progress";
      case "Upcoming":
        return "training-status-upcoming";
      default:
        return "";
    }
  };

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
          <h2>{stats.total || 0}</h2>
        </div>

        <div className="training-stat-card">
          <span>Completed</span>
          <h2>{stats.completed || 0}</h2>
        </div>

        <div className="training-stat-card">
          <span>In Progress</span>
          <h2>{stats.inProgress || 0}</h2>
        </div>

        <div className="training-stat-card">
          <span>Upcoming</span>
          <h2>{stats.upcoming || 0}</h2>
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
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Upcoming">Upcoming</option>
            </select>
          </div>
        </div>

        {filteredTrainings.length === 0 ? (
          <div className="trainings-empty">
            No training records found.
          </div>
        ) : (
          <div className="trainings-table-wrapper">
            <table className="trainings-table">
              <thead>
                <tr>
                  <th>Training</th>
                  <th>Category</th>
                  <th>Instructor</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Progress</th>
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
                    <td>{training.category}</td>
                    <td>{training.instructor}</td>
                    <td>{training.startDate}</td>
                    <td>{training.endDate}</td>
                    <td>
                      <div className="training-table-progress">
                        <div className="training-progress-track">
                          <div
                            className="training-progress-fill"
                            style={{ width: `${training.progress}%` }}
                          />
                        </div>
                        <span>{training.progress}%</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`training-status ${getStatusClass(
                          training.status
                        )}`}
                      >
                        {training.status}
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