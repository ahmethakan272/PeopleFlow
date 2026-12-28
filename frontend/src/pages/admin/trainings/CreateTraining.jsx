
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./TrainingForm.css";

const emptyForm = {
  title: "",
  provider: "",
  instructor: "",
  startDate: "",
  endDate: "",
  durationHours: "",
  status: "PLANNED",
  employeeId: "",
  description: "",
  certificate: "",
};

function CreateTraining() {
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get("/employees");
        setEmployees(response.data || []);
      } catch (err) {
        console.error("Employees could not be loaded:", err);
        setError("Employees could not be loaded.");
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.employeeId) {
      setError("Please select an employee.");
      return;
    }

    if (
      form.startDate &&
      form.endDate &&
      form.endDate < form.startDate
    ) {
      setError("End date cannot be before start date.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      provider: form.provider.trim() || null,
      instructor: form.instructor.trim() || null,
      startDate: form.startDate || null,
      endDate: form.endDate || null,
      durationHours:
        form.durationHours === "" ? null : Number(form.durationHours),
      status: form.status,
      employeeId: Number(form.employeeId),
      description: form.description.trim() || null,
      certificate: form.certificate.trim() || null,
    };

    try {
      setLoading(true);
      await api.post("/trainings", payload);
      navigate("/admin/trainings");
    } catch (err) {
      console.error("Training creation failed:", err);
      setError(
        err.response?.data?.message ||
          "Training could not be created. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="training-form-page">
      <div className="training-form-header">
        <div>
          <button
            className="training-back-btn"
            type="button"
            onClick={() => navigate("/admin/trainings")}
          >
            <ArrowLeft size={17} /> Back to Trainings
          </button>
          <h1>Create Training</h1>
          <p>Add a new employee training program.</p>
        </div>
      </div>

      <form className="training-form-card" onSubmit={handleSubmit}>
        {error && <p className="error-message">{error}</p>}

        <div className="training-form-grid">
          <label>
            Training Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Training title"
              maxLength={150}
              required
            />
          </label>

          <label>
            Employee *
            <select
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              required
              disabled={loadingEmployees}
            >
              <option value="" disabled>
                {loadingEmployees ? "Loading employees..." : "Select employee"}
              </option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.firstName} {employee.lastName} (ID: {employee.id})
                </option>
              ))}
            </select>
          </label>

          <label>
            Provider
            <input
              name="provider"
              value={form.provider}
              onChange={handleChange}
              placeholder="Training provider"
              maxLength={150}
            />
          </label>

          <label>
            Instructor
            <input
              name="instructor"
              value={form.instructor}
              onChange={handleChange}
              placeholder="Instructor name"
              maxLength={150}
            />
          </label>

          <label>
            Start Date
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
            />
          </label>

          <label>
            End Date
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              min={form.startDate || undefined}
            />
          </label>

          <label>
            Duration (Hours)
            <input
              type="number"
              name="durationHours"
              min="0"
              value={form.durationHours}
              onChange={handleChange}
              placeholder="Duration in hours"
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="PLANNED">Planned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </label>

          <label className="training-full-field">
            Certificate
            <input
              name="certificate"
              value={form.certificate}
              onChange={handleChange}
              placeholder="Certificate information"
              maxLength={500}
            />
          </label>

          <label className="training-full-field">
            Description
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder="Training description..."
              maxLength={1000}
            />
          </label>
        </div>

        <div className="training-form-actions">
          <button
            type="button"
            className="training-cancel-btn"
            onClick={() => navigate("/admin/trainings")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="training-save-btn"
            disabled={loading || loadingEmployees}
          >
            <Save size={17} />
            {loading ? "Creating..." : "Create Training"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTraining;
