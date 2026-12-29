
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./TrainingForm.css";

function EditTraining() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError("");

        const [trainingResponse, employeesResponse] = await Promise.all([
          api.get(`/trainings/${id}`),
          api.get("/employees"),
        ]);

        const training = trainingResponse.data;

        setForm({
          title: training.title || "",
          provider: training.provider || "",
          instructor: training.instructor || "",
          startDate: training.startDate || "",
          endDate: training.endDate || "",
          durationHours: training.durationHours ?? "",
          status: training.status || "PLANNED",
          employeeId: training.employeeId ?? "",
          description: training.description || "",
          certificate: training.certificate || "",
        });

        setEmployees(employeesResponse.data);
      } catch (err) {
        console.error("Training data could not be loaded:", err);
        setError(
          err.response?.data?.message ||
            "Training information could not be loaded."
        );
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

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
      employeeId: form.employeeId ? Number(form.employeeId) : null,
      description: form.description.trim() || null,
      certificate: form.certificate.trim() || null,
    };

    try {
      setLoading(true);

      await api.put(`/trainings/${id}`, payload);

      navigate(`/hr/trainings/${id}`);
    } catch (err) {
      console.error("Training update failed:", err);
      setError(
        err.response?.data?.message ||
          "Training could not be updated. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!form) {
    return (
      <div className="training-form-page">
        {error ? (
          <>
            <p className="error-message">{error}</p>
            <button
              className="training-back-btn"
              type="button"
              onClick={() => navigate("/hr/trainings")}
            >
              <ArrowLeft size={17} /> Back to Trainings
            </button>
          </>
        ) : (
          <p>Loading training...</p>
        )}
      </div>
    );
  }

  return (
    <div className="training-form-page">
      <div className="training-form-header">
        <div>
          <button
            className="training-back-btn"
            type="button"
            onClick={() => navigate(`/hr/trainings/${id}`)}
          >
            <ArrowLeft size={17} /> Back to Details
          </button>
          <h1>Edit Training</h1>
          <p>Update the training program information.</p>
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
              maxLength={150}
              required
            />
          </label>

          <label>
            Employee
            <select
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
            >
              <option value="">No employee selected</option>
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
              maxLength={150}
            />
          </label>

          <label>
            Instructor
            <input
              name="instructor"
              value={form.instructor}
              onChange={handleChange}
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
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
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
              maxLength={1000}
            />
          </label>
        </div>

        <div className="training-form-actions">
          <button
            type="button"
            className="training-cancel-btn"
            onClick={() => navigate(`/hr/trainings/${id}`)}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="training-save-btn"
            disabled={loading}
          >
            <Save size={17} />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditTraining;
