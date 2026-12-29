import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./HolidayForm.css";

const emptyForm = {
  name: "",
  startDate: "",
  endDate: "",
  officialHoliday: false,
  active: true,
  description: "",
};

function CreateHoliday() {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.endDate < form.startDate) {
      alert("End date cannot be earlier than start date.");
      return;
    }

    const holidayData = {
      name: form.name.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      officialHoliday: form.officialHoliday,
      active: form.active,
      description: form.description.trim() || null,
    };

    try {
      setLoading(true);
      await api.post("/holidays", holidayData);
      alert("Holiday created successfully.");
      navigate("/hr/holidays");
    } catch (error) {
      console.error("Holiday creation error:", error);
      alert(
        error.response?.data?.message ||
          "Holiday could not be created. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="holiday-form-page">
      <div className="holiday-form-header">
        <div>
          <button
            className="holiday-back-btn"
            type="button"
            onClick={() => navigate("/hr/holidays")}
          >
            <ArrowLeft size={17} /> Back to Holidays
          </button>

          <h1>Create Holiday</h1>
          <p>Add a new company holiday or public holiday.</p>
        </div>
      </div>

      <form className="holiday-form-card" onSubmit={handleSubmit}>
        <div className="holiday-form-grid">
          <label className="holiday-full-field">
            Holiday Name *
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Holiday name"
              maxLength={150}
              required
            />
          </label>

          <label>
            Start Date *
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            End Date *
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              min={form.startDate || undefined}
              required
            />
          </label>

          <label className="holiday-checkbox-field">
            <input
              type="checkbox"
              name="officialHoliday"
              checked={form.officialHoliday}
              onChange={handleChange}
            />
            Official holiday
          </label>

          <label className="holiday-checkbox-field">
            <input
              type="checkbox"
              name="active"
              checked={form.active}
              onChange={handleChange}
            />
            Active
          </label>

          <label className="holiday-full-field">
            Description
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder="Holiday description..."
              maxLength={500}
            />
          </label>
        </div>

        <div className="holiday-form-actions">
          <button
            type="button"
            className="holiday-cancel-btn"
            onClick={() => navigate("/hr/holidays")}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="holiday-save-btn"
            disabled={loading}
          >
            <Save size={17} />
            {loading ? "Creating..." : "Create Holiday"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateHoliday;
