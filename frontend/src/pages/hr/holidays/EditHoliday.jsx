import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./HolidayForm.css";

function EditHoliday() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchHoliday = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/holidays/${id}`);
        const holiday = response.data;

        setForm({
          name: holiday.name || "",
          startDate: holiday.startDate || "",
          endDate: holiday.endDate || "",
          officialHoliday: holiday.officialHoliday ?? false,
          active: holiday.active ?? true,
          description: holiday.description || "",
        });
      } catch (error) {
        console.error("Holiday fetch error:", error);
        alert(
          error.response?.data?.message ||
            "Holiday could not be found."
        );
        navigate("/hr/holidays");
      } finally {
        setLoading(false);
      }
    };

    fetchHoliday();
  }, [id, navigate]);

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
      setSaving(true);

      await api.put(`/holidays/${id}`, holidayData);

      alert("Holiday updated successfully.");
      navigate(`/hr/holidays/${id}`);
    } catch (error) {
      console.error("Holiday update error:", error);
      alert(
        error.response?.data?.message ||
          "Holiday could not be updated. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return <p>Loading holiday...</p>;
  }

  return (
    <div className="holiday-form-page">
      <div className="holiday-form-header">
        <div>
          <button
            className="holiday-back-btn"
            type="button"
            onClick={() => navigate(`/hr/holidays/${id}`)}
          >
            <ArrowLeft size={17} /> Back to Details
          </button>

          <h1>Edit Holiday</h1>
          <p>Update holiday information.</p>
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
              maxLength={500}
            />
          </label>
        </div>

        <div className="holiday-form-actions">
          <button
            type="button"
            className="holiday-cancel-btn"
            onClick={() => navigate(`/hr/holidays/${id}`)}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="holiday-save-btn"
            disabled={saving}
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditHoliday;
