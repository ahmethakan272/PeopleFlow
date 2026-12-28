import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTrainings, getTrainingStats } from "./trainingData";
import "./Trainings.css";

function Trainings() {
  const navigate = useNavigate();
  const [trainings] = useState(getTrainings);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        training.title.toLowerCase().includes(searchText) ||
        training.instructor.toLowerCase().includes(searchText) ||
        training.id.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || training.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || training.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [trainings, search, statusFilter, categoryFilter]);

  const stats = getTrainingStats(trainings);

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "completed";
      case "Ongoing":
        return "ongoing";
      case "Upcoming":
        return "upcoming";
      default:
        return "";
    }
  };

  return (
    <div className="manager-trainings-page">
      <div className="page-header">
        <div>
          <h1>Training Programs</h1>
          <p>View your team's training programs and participation details.</p>
        </div>
      </div>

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
          <option value="Upcoming">Upcoming</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Technical">Technical</option>
          <option value="Professional">Professional</option>
          <option value="Management">Management</option>
          <option value="Soft Skills">Soft Skills</option>
        </select>
      </div>

      <div className="training-table-container">
        <table className="training-table">
          <thead>
            <tr>
              <th>Training ID</th>
              <th>Training Title</th>
              <th>Category</th>
              <th>Instructor</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Participants</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTrainings.length > 0 ? (
              filteredTrainings.map((training) => (
                <tr key={training.id}>
                  <td>{training.id}</td>
                  <td>{training.title}</td>
                  <td>{training.category}</td>
                  <td>{training.instructor}</td>
                  <td>{training.startDate}</td>
                  <td>{training.endDate}</td>
                  <td>{training.participants.length}</td>
                  <td>
                    <span className={`training-status ${getStatusClass(training.status)}`}>
                      {training.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="training-view-btn"
                      onClick={() => navigate(`/manager/trainings/${training.id}`)}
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