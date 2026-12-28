import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./PositionForm.css";

function EditPosition() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    active: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosition = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/positions/${id}`);
        const position = response.data;

        setForm({
          title: position.title || "",
          description: position.description || "",
          active: position.active ?? true,
        });
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
            "Failed to load position information."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosition();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title || title.length > 100) {
      setError("Position title must be between 1 and 100 characters.");
      return;
    }

    if (description.length > 500) {
      setError("Description cannot exceed 500 characters.");
      return;
    }

    try {
      setSaving(true);

      await api.put(`/positions/${id}`, {
        title,
        description,
        active: form.active,
      });

      navigate("/admin/positions");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update position. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="position-form-not-found">
        <p>Loading position...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="position-form-not-found">
        <h2>Position not found</h2>
        <button
          className="position-form-back"
          onClick={() => navigate("/admin/positions")}
        >
          <ArrowLeft size={17} />
          Back to Positions
        </button>
      </div>
    );
  }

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

        <h1>Edit Position</h1>
        <p>Update the information for this job position.</p>
      </div>

      <div className="position-form-card">
        <h2>Position Information</h2>
        <p>Make changes to the position details below.</p>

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
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPosition;
