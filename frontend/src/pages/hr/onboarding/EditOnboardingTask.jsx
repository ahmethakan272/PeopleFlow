
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./OnboardingForm.css";

const taskTypes = [
  { value: "ONBOARDING", label: "Onboarding" },
  { value: "OFFBOARDING", label: "Offboarding" },
];

const taskStatuses = [
  { value: "PENDING", label: "Pending" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

function EditOnboardingTask() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const backToDetails = () =>
    navigate(`/hr/onboarding-tasks/${id}`);

  const backToTasks = () =>
    navigate("/hr/onboarding-tasks");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [taskResponse, employeesResponse] = await Promise.all([
          api.get(`/onboarding-tasks/${id}`),
          api.get("/employees"),
        ]);

        const task = taskResponse.data;

        setEmployees(employeesResponse.data || []);

        setForm({
          title: task.title || "",
          description: task.description || "",
          type: task.type || "ONBOARDING",
          status: task.status || "PENDING",
          dueDate: task.dueDate || "",
          completedDate: task.completedDate || "",
          employeeId: task.employeeId ? String(task.employeeId) : "",
          assignedById: task.assignedById
            ? String(task.assignedById)
            : "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Onboarding task could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.employeeId) {
      setError("Please select an employee.");
      return;
    }

    if (!form.dueDate) {
      setError("Please select a due date.");
      return;
    }

    if (
      form.completedDate &&
      form.completedDate < form.dueDate
    ) {
      setError("Completed date cannot be earlier than the due date.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      type: form.type,
      status: form.status,
      dueDate: form.dueDate,
      completedDate: form.completedDate || null,
      employeeId: Number(form.employeeId),
      assignedById: form.assignedById
        ? Number(form.assignedById)
        : null,
    };

    try {
      setSaving(true);

      await api.put(`/onboarding-tasks/${id}`, payload);

      navigate(`/hr/onboarding-tasks/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Onboarding task could not be updated."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="onboarding-form-page">Loading task...</div>;
  }

  if (!form) {
    return (
      <div className="onboarding-form-page">
        <p>{error || "Task not found."}</p>
        <button
          type="button"
          className="onboarding-back-btn"
          onClick={backToTasks}
        >
          <ArrowLeft size={18} /> Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="onboarding-form-page">
      <div className="onboarding-form-header">
        <button
          type="button"
          className="onboarding-back-btn"
          onClick={backToDetails}
        >
          <ArrowLeft size={18} /> Back to Details
        </button>

        <h1>Edit Onboarding Task</h1>
        <p>Update the onboarding task information.</p>
      </div>

      <form className="onboarding-form-card" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="onboarding-form-grid">
          <label>
            Task Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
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
            >
              <option value="">Select employee</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.firstName} {employee.lastName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Task Type *
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              {taskTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Assigned By
            <select
              name="assignedById"
              value={form.assignedById}
              onChange={handleChange}
            >
              <option value="">Not assigned</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.firstName} {employee.lastName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Due Date *
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Completed Date
            <input
              type="date"
              name="completedDate"
              value={form.completedDate}
              onChange={handleChange}
            />
          </label>

          <label>
            Status *
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            >
              {taskStatuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </label>

          <label className="onboarding-full-field">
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

        <div className="onboarding-form-actions">
          <button
            type="button"
            className="onboarding-cancel-btn"
            onClick={backToDetails}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="onboarding-save-btn"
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

export default EditOnboardingTask;
