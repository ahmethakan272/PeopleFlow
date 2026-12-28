
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { addRecruitment, getRecruitments } from "./recruitmentData";
import "./CreateRecruitment.css";

function CreateRecruitment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    jobTitle: "",
    department: "",
    employmentType: "Full-time",
    location: "",
    openings: 1,
    applicants: 0,
    postedDate: new Date().toISOString().split("T")[0],
    deadline: "",
    status: "Open",
    description: "",
    requirements: "",
    hiringManager: "",
  });

  const [error, setError] = useState("");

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
        item.jobTitle.trim().toLowerCase() ===
          formData.jobTitle.trim().toLowerCase() &&
        item.department.trim().toLowerCase() ===
          formData.department.trim().toLowerCase() &&
        item.status === "Open"
    );

    if (duplicate) {
      setError("An open recruitment for this job and department already exists.");
      return;
    }

    addRecruitment({
      ...formData,
      jobTitle: formData.jobTitle.trim(),
      department: formData.department.trim(),
      location: formData.location.trim(),
      hiringManager: formData.hiringManager.trim(),
    });

    navigate("/hr/recruitments");
  };

  return (
    <div className="hr-create-recruitment-page">
      <div className="hr-create-recruitment-header">
        <button
          type="button"
          className="hr-create-recruitment-back"
          onClick={() => navigate("/hr/recruitments")}
        >
          <ArrowLeft size={18} />
          Back to Recruitments
        </button>

        <h1>Create Recruitment</h1>
        <p>Create a new job opening for your organization.</p>
      </div>

      <form className="hr-create-recruitment-form" onSubmit={handleSubmit}>
        <div className="hr-create-recruitment-section">
          <h3>Job Information</h3>

          <div className="hr-create-recruitment-grid">
            <div className="hr-create-recruitment-field">
              <label>Job Title *</label>
              <input
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                required
              />
            </div>

            <div className="hr-create-recruitment-field">
              <label>Department *</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g. Engineering"
                required
              />
            </div>

            <div className="hr-create-recruitment-field">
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

            <div className="hr-create-recruitment-field">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Istanbul / Remote"
                required
              />
            </div>

            <div className="hr-create-recruitment-field">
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

            <div className="hr-create-recruitment-field">
              <label>Current Applicants</label>
              <input
                type="number"
                name="applicants"
                min="0"
                value={formData.applicants}
                onChange={handleChange}
              />
            </div>

            <div className="hr-create-recruitment-field">
              <label>Posted Date *</label>
              <input
                type="date"
                name="postedDate"
                value={formData.postedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-create-recruitment-field">
              <label>Application Deadline *</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                min={formData.postedDate}
                required
              />
            </div>

            <div className="hr-create-recruitment-field">
              <label>Hiring Manager *</label>
              <input
                name="hiringManager"
                value={formData.hiringManager}
                onChange={handleChange}
                placeholder="Enter manager name"
                required
              />
            </div>

            <div className="hr-create-recruitment-field">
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

            <div className="hr-create-recruitment-field full-width">
              <label>Job Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the job responsibilities..."
                rows="4"
                required
              />
            </div>

            <div className="hr-create-recruitment-field full-width">
              <label>Requirements *</label>
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                placeholder="List required skills and qualifications..."
                rows="4"
                required
              />
            </div>
          </div>

          {error && <p className="hr-create-recruitment-error">{error}</p>}
        </div>

        <div className="hr-create-recruitment-actions">
          <button
            type="button"
            className="hr-create-recruitment-cancel"
            onClick={() => navigate("/hr/recruitments")}
          >
            Cancel
          </button>

          <button type="submit" className="hr-create-recruitment-save">
            <Save size={17} />
            Create Recruitment
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateRecruitment;
