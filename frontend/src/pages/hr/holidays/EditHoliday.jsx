
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getHolidayById,
  getHolidays,
  updateHoliday,
} from "./holidaysData";
import "./HolidayForm.css";

function EditHoliday() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const holiday = getHolidayById(id);

    if (holiday) {
      setFormData({
        ...holiday,
        isOfficial: Boolean(holiday.isOfficial),
      });
    }
  }, [id]);

  if (!formData) {
    return (
      <div className="hr-holiday-form-page">
        <h2>Holiday not found.</h2>
        <button
          type="button"
          className="hr-holiday-back-btn"
          onClick={() => navigate("/hr/holidays")}
        >
          <ArrowLeft size={18} />
          Back to Holidays
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name.trim() ||
      !formData.date ||
      !formData.endDate ||
      !formData.type
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.endDate < formData.date) {
      setError("End date cannot be before start date.");
      return;
    }

    const duplicate = getHolidays().some(
      (holiday) =>
        holiday.id !== id &&
        holiday.name.trim().toLowerCase() ===
          formData.name.trim().toLowerCase() &&
        holiday.date === formData.date
    );

    if (duplicate) {
      setError("A holiday with this name and start date already exists.");
      return;
    }

    updateHoliday(id, {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
    });

    navigate(`/hr/holidays/${id}`);
  };

  return (
    <div className="hr-holiday-form-page">
      <div className="hr-holiday-form-header">
        <button
          type="button"
          className="hr-holiday-back-btn"
          onClick={() => navigate(`/hr/holidays/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>

        <div>
          <h1>Edit Holiday</h1>
          <p>Update holiday information.</p>
        </div>
      </div>

      <form className="hr-holiday-form" onSubmit={handleSubmit}>
        {error && (
          <div className="hr-holiday-form-error">{error}</div>
        )}

        <div className="hr-holiday-form-section">
          <h2>Holiday Information</h2>

          <div className="hr-holiday-form-grid">
            <div className="hr-holiday-field">
              <label>Holiday Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-holiday-field">
              <label>Holiday Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="National">National</option>
                <option value="Religious">Religious</option>
                <option value="Company">Company</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="hr-holiday-field">
              <label>Start Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-holiday-field">
              <label>End Date *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                min={formData.date || undefined}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-holiday-field">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="hr-holiday-field hr-holiday-checkbox-field">
              <label>
                <input
                  type="checkbox"
                  name="isOfficial"
                  checked={formData.isOfficial}
                  onChange={handleChange}
                />
                Official Public Holiday
              </label>
            </div>
          </div>
        </div>

        <div className="hr-holiday-form-section">
          <h2>Description</h2>

          <div className="hr-holiday-field">
            <label>Holiday Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />
          </div>
        </div>

        <div className="hr-holiday-form-actions">
          <button
            type="button"
            className="hr-holiday-cancel-btn"
            onClick={() => navigate(`/hr/holidays/${id}`)}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="hr-holiday-save-btn"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditHoliday;
