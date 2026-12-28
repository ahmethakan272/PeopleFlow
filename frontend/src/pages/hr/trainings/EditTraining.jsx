
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getTrainingById,
  getTrainings,
  updateTraining,
} from "./trainingData";
import "./TrainingForm.css";

function EditTraining() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const training = getTrainingById(id);

    if (training) {
      setFormData({
        ...training,
        capacity: String(training.capacity),
        enrolledCount: String(training.enrolledCount),
      });
    }
  }, [id]);

  if (!formData) {
    return (
      <div className="hr-training-form-page">
        <h2>Training not found.</h2>
        <button
          type="button"
          className="hr-training-back-btn"
          onClick={() => navigate("/hr/trainings")}
        >
          <ArrowLeft size={18} />
          Back to Trainings
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.title.trim() ||
      !formData.trainer.trim() ||
      !formData.department.trim() ||
      !formData.location.trim() ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.startTime ||
      !formData.endTime
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.endDate < formData.startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    if (
      formData.startDate === formData.endDate &&
      formData.endTime <= formData.startTime
    ) {
      setError("End time must be after start time.");
      return;
    }

    const capacity = Number(formData.capacity);
    const enrolledCount = Number(formData.enrolledCount);

    if (
      capacity < 1 ||
      enrolledCount < 0 ||
      enrolledCount > capacity
    ) {
      setError("Please enter valid capacity and participant numbers.");
      return;
    }

    const duplicate = getTrainings().some(
      (training) =>
        training.id !== id &&
        training.title.toLowerCase() ===
          formData.title.trim().toLowerCase() &&
        training.startDate === formData.startDate
    );

    if (duplicate) {
      setError("A training with this title and start date already exists.");
      return;
    }

    updateTraining(id, {
      ...formData,
      title: formData.title.trim(),
      trainer: formData.trainer.trim(),
      department: formData.department.trim(),
      location: formData.location.trim(),
      capacity,
      enrolledCount,
    });

    navigate(`/hr/trainings/${id}`);
  };

  return (
    <div className="hr-training-form-page">
      <div className="hr-training-form-header">
        <button
          type="button"
          className="hr-training-back-btn"
          onClick={() => navigate(`/hr/trainings/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>

        <div>
          <h1>Edit Training</h1>
          <p>Update training program information.</p>
        </div>
      </div>

      <form className="hr-training-form" onSubmit={handleSubmit}>
        {error && <div className="hr-training-form-error">{error}</div>}

        <div className="hr-training-form-section">
          <h2>Training Information</h2>

          <div className="hr-training-form-grid">
            <div className="hr-training-field">
              <label>Training Title *</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Technical">Technical</option>
                <option value="Soft Skills">Soft Skills</option>
                <option value="Management">Management</option>
                <option value="Compliance">Compliance</option>
                <option value="Safety">Safety</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="hr-training-field">
              <label>Trainer *</label>
              <input
                name="trainer"
                value={formData.trainer}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>Training Type *</label>
              <select
                name="trainingType"
                value={formData.trainingType}
                onChange={handleChange}
              >
                <option value="Internal">Internal</option>
                <option value="External">External</option>
                <option value="Online">Online</option>
              </select>
            </div>

            <div className="hr-training-field">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="hr-training-form-section">
          <h2>Schedule</h2>

          <div className="hr-training-form-grid">
            <div className="hr-training-field">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>End Date *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || undefined}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>Start Time *</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>End Time *</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="hr-training-form-section">
          <h2>Participants and Status</h2>

          <div className="hr-training-form-grid">
            <div className="hr-training-field">
              <label>Capacity *</label>
              <input
                type="number"
                name="capacity"
                min="1"
                value={formData.capacity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-training-field">
              <label>Enrolled Participants</label>
              <input
                type="number"
                name="enrolledCount"
                min="0"
                value={formData.enrolledCount}
                onChange={handleChange}
              />
            </div>

            <div className="hr-training-field">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Open">Open</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <div className="hr-training-form-section">
          <h2>Additional Information</h2>

          <div className="hr-training-field">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="hr-training-field">
            <label>Requirements</label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <div className="hr-training-form-actions">
          <button
            type="button"
            className="hr-training-cancel-btn"
            onClick={() => navigate(`/hr/trainings/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="hr-training-save-btn">
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditTraining;
