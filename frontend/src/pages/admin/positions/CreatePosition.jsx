import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./PositionForm.css";

function CreatePosition() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    active: true,
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title) {
      setError("Position title is required.");
      return;
    }

    if (title.length > 100) {
      setError("Position title cannot exceed 100 characters.");
      return;
    }

    if (description.length > 500) {
      setError("Description cannot exceed 500 characters.");
      return;
    }

    try {
      setSaving(true);

      await api.post("/positions", {
        title,
        description,
        active: form.active,
      });

      navigate("/admin/positions");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to create position. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="position-form-page">
      <div className="position-form-header">
        <button
          className="position-form-back"
          onClick={() => navigate("/admin/positions")}
        >
          <ArrowLeft size={17} />
          Back to Positions
        </button>

        <h1>Create Position</h1>
        <p>Add a new job position to your organization.</p>
      </div>

      <div className="position-form-card">
        <h2>Position Information</h2>
        <p>Enter the details of the new position below.</p>

        <form onSubmit={handleSubmit}>
          <div className="position-form-grid">
            <label className="position-form-field">
              <span>Position Title *</span>
              <input
                required
                maxLength={100}
                value={form.title}
                onChange={(e) => {
                  setForm({ ...form, title: e.target.value });
                  setError("");
                }}
                placeholder="e.g. Software Developer"
              />
            </label>

            <label className="position-form-field position-form-full">
              <span>Description</span>
              <textarea
                rows="4"
                maxLength={500}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe the position..."
              />
            </label>

            <label className="position-form-checkbox position-form-full">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) =>
                  setForm({ ...form, active: e.target.checked })
                }
              />
              Active position
            </label>
          </div>

          {error && <p className="position-form-error">{error}</p>}

          <div className="position-form-actions">
            <button
              type="button"
              className="position-form-cancel"
              onClick={() => navigate("/admin/positions")}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="position-form-submit"
              disabled={saving}
            >
              <Save size={16} />
              {saving ? "Creating..." : "Create Position"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePosition;
