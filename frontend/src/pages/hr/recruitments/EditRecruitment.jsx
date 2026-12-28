
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getRecruitmentById,
  getRecruitments,
  updateRecruitment,
} from "./recruitmentData";
import "./EditRecruitment.css";

function EditRecruitment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const recruitment = getRecruitmentById(id);

    if (recruitment) {
      setFormData({ ...recruitment });
    }
  }, [id]);

  if (!formData) {
    return (
      <div className="hr-edit-recruitment-not-found">
        <h2>Recruitment Not Found</h2>
        <button onClick={() => navigate("/hr/recruitments")}>
          Back to Recruitments
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: ["openings", "applicants"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.openings < 1 || formData.applicants < 0) {
      setError("Openings must be at least 1 and applicants cannot be negative.");
      return;
    }

    if (formData.deadline < formData.postedDate) {
      setError("Deadline cannot be earlier than the posted date.");
      return;
    }

    const duplicate = getRecruitments().some(
      (item) =>
        item.id !== id &&
        item.jobTitle.trim().toLowerCase() ===
          formData.jobTitle.trim().toLowerCase() &&
        item.department.trim().toLowerCase() ===
          formData.department.trim().toLowerCase() &&
        item.status === "Open" &&
        formData.status === "Open"
    );

    if (duplicate) {
      setError("Another open recruitment for this job and department already exists.");
      return;
    }

    updateRecruitment(id, {
      ...formData,
      jobTitle: formData.jobTitle.trim(),
      department: formData.department.trim(),
      location: formData.location.trim(),
      hiringManager: formData.hiringManager.trim(),
    });

    navigate(`/hr/recruitments/${id}`);
  };

  return (
    <div className="hr-edit-recruitment-page">
      <div className="hr-edit-recruitment-header">
        <button
          type="button"
          className="hr-edit-recruitment-back"
          onClick={() => navigate(`/hr/recruitments/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>

        <h1>Edit Recruitment</h1>
        <p>Update the job opening information.</p>
      </div>

      <form className="hr-edit-recruitment-form" onSubmit={handleSubmit}>
        <div className="hr-edit-recruitment-section">
          <h3>Job Information</h3>

          <div className="hr-edit-recruitment-grid">
            <div className="hr-edit-recruitment-field">
              <label>Job Title *</label>
              <input
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Employment Type *</label>
              <select
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Number of Openings *</label>
              <input
                type="number"
                name="openings"
                min="1"
                value={formData.openings}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Current Applicants</label>
              <input
                type="number"
                name="applicants"
                min="0"
                value={formData.applicants}
                onChange={handleChange}
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Posted Date *</label>
              <input
                type="date"
                name="postedDate"
                value={formData.postedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Application Deadline *</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                min={formData.postedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Hiring Manager *</label>
              <input
                name="hiringManager"
                value={formData.hiringManager}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-edit-recruitment-field">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            <div className="hr-edit-recruitment-field full-width">
              <label>Job Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            <div className="hr-edit-recruitment-field full-width">
              <label>Requirements *</label>
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>
          </div>

          {error && <p className="hr-edit-recruitment-error">{error}</p>}
        </div>

        <div className="hr-edit-recruitment-actions">
          <button
            type="button"
            className="hr-edit-recruitment-cancel"
            onClick={() => navigate(`/hr/recruitments/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="hr-edit-recruitment-save">
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditRecruitment;
