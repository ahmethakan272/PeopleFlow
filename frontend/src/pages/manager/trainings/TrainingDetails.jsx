import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./TrainingDetails.css";

function TrainingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [training, setTraining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTraining();
  }, [id]);

  const fetchTraining = async () => {
    try {
      setLoading(true);
      setError("");

      const managerResponse = await api.get("/employees/me");
      const manager = managerResponse.data;

      if (!manager?.departmentId) {
        setTraining(null);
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

      const trainingResponse = await api.get(`/trainings/${id}`);
      const trainingData = trainingResponse.data;

      if (!employeeIds.has(trainingData.employeeId)) {
        setTraining(null);
        setError("Training not found in your department.");
        return;
      }

      setTraining(trainingData);
    } catch (err) {
      console.error("Training details fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Training details could not be loaded."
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

  if (loading) {
    return (
      <div className="training-details-page">
        <p>Loading training details...</p>
      </div>
    );
  }

  if (!training) {
    return (
      <div className="training-details-page">
        <h2>{error || "Training Not Found"}</h2>
        <button onClick={() => navigate("/manager/trainings")}>
          Back to Trainings
        </button>
      </div>
    );
  }

  return (
    <div className="training-details-page">
      <div className="training-details-header">
        <div>
          <h1>Training Details</h1>
          <p>View training program information.</p>
        </div>

        <button
          className="training-back-btn"
          onClick={() => navigate("/manager/trainings")}
        >
          Back to Trainings
        </button>
      </div>

      <div className="training-details-card">
        <div className="training-details-title">
          <div>
            <h2>{training.title}</h2>
            <span>{training.id}</span>
          </div>

          <span
            className={`training-status ${getStatusClass(training.status)}`}
          >
            {getStatusLabel(training.status)}
          </span>
        </div>

        <div className="training-details-grid">
          <div className="training-detail-item">
            <span>Provider</span>
            <strong>{training.provider || "-"}</strong>
          </div>

          <div className="training-detail-item">
            <span>Instructor</span>
            <strong>{training.instructor || "-"}</strong>
          </div>

          <div className="training-detail-item">
            <span>Start Date</span>
            <strong>{training.startDate || "-"}</strong>
          </div>

          <div className="training-detail-item">
            <span>End Date</span>
            <strong>{training.endDate || "-"}</strong>
          </div>

          <div className="training-detail-item">
            <span>Duration</span>
            <strong>
              {training.durationHours ?? "-"} Hours
            </strong>
          </div>

          <div className="training-detail-item">
            <span>Employee</span>
            <strong>{training.employeeName || "-"}</strong>
          </div>
        </div>

        <div className="training-description">
          <h3>Description</h3>
          <p>{training.description || "-"}</p>
        </div>

        <div className="training-participants">
          <h3>Assigned Employee</h3>

          <div className="participants-table-container">
            <table className="participants-table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Employee Name</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>{training.employeeId}</td>
                  <td>{training.employeeName || "-"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrainingDetails;
