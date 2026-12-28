
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Edit,
  GraduationCap,
} from "lucide-react";
import { getTrainings } from "./trainingData";
import "./Trainings.css";

function Trainings() {
  const navigate = useNavigate();

  const [trainings, setTrainings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    setTrainings(getTrainings());
  }, []);

  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        training.title.toLowerCase().includes(search) ||
        training.category.toLowerCase().includes(search) ||
        training.trainer.toLowerCase().includes(search) ||
        training.department.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || training.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [trainings, searchTerm, statusFilter]);

  const completedCount = trainings.filter(
    (training) => training.status === "Completed"
  ).length;

  const scheduledCount = trainings.filter(
    (training) => training.status === "Scheduled"
  ).length;

  const openCount = trainings.filter(
    (training) => training.status === "Open"
  ).length;

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  return (
    <div className="hr-trainings-page">
      <div className="hr-trainings-header">
        <div>
          <h1>Training Management</h1>
          <p>Manage employee training programs and sessions.</p>
        </div>

        <button
          className="hr-trainings-add-btn"
          onClick={() => navigate("/hr/trainings/create")}
        >
          <Plus size={18} />
          Add Training
        </button>
      </div>

      <div className="hr-trainings-stats">
        <div className="hr-trainings-stat-card">
          <div className="hr-trainings-stat-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Total Trainings</span>
            <h2>{trainings.length}</h2>
          </div>
        </div>

        <div className="hr-trainings-stat-card">
          <div className="hr-trainings-stat-icon completed">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>
        </div>

        <div className="hr-trainings-stat-card">
          <div className="hr-trainings-stat-icon scheduled">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Scheduled</span>
            <h2>{scheduledCount}</h2>
          </div>
        </div>

        <div className="hr-trainings-stat-card">
          <div className="hr-trainings-stat-icon open">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Open</span>
            <h2>{openCount}</h2>
          </div>
        </div>
      </div>

      <div className="hr-trainings-toolbar">
        <div className="hr-trainings-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search training, category, trainer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="hr-trainings-table-container">
        <table className="hr-trainings-table">
          <thead>
            <tr>
              <th>Training</th>
              <th>Category</th>
              <th>Trainer</th>
              <th>Department</th>
              <th>Training Type</th>
              <th>Start Date</th>
              <th>Participants</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTrainings.length > 0 ? (
              filteredTrainings.map((training) => (
                <tr key={training.id}>
                  <td>
                    <div className="hr-training-name">
                      <strong>{training.title}</strong>
                      <small>{training.id}</small>
                    </div>
                  </td>

                  <td>{training.category}</td>
                  <td>{training.trainer}</td>
                  <td>{training.department}</td>
                  <td>{training.trainingType}</td>
                  <td>{training.startDate}</td>
                  <td>
                    {training.enrolledCount}/{training.capacity}
                  </td>

                  <td>
                    <span
                      className={`hr-training-status ${getStatusClass(training.status)}`}
                    >
                      {training.status}
                    </span>
                  </td>

                  <td>
                    <div className="hr-trainings-actions">
                      <button
                        title="View Details"
                        onClick={() =>
                          navigate(`/hr/trainings/${training.id}`)
                        }
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit Training"
                        onClick={() =>
                          navigate(`/hr/trainings/${training.id}/edit`)
                        }
                      >
                        <Edit size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="hr-trainings-empty">
                  No trainings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="hr-trainings-results">
        Showing {filteredTrainings.length} of {trainings.length} trainings
      </div>
    </div>
  );
}

export default Trainings;
