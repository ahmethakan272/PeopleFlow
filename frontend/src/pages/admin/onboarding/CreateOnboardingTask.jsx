import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./OnboardingForm.css";

const emptyForm = {
  title: "",
  employeeId: "",
  type: "ONBOARDING",
  description: "",
  assignedById: "",
  dueDate: "",
  completedDate: "",
  status: "PENDING",
};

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

function CreateOnboardingTask() {
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeesResponse, currentEmployeeResponse] =
          await Promise.all([
            api.get("/employees"),
            api.get("/employees/me").catch(() => null),
          ]);

        setEmployees(employeesResponse.data || []);

        const currentEmployee = currentEmployeeResponse?.data;

        if (currentEmployee?.id) {
          setForm((prev) => ({
            ...prev,
            assignedById: String(currentEmployee.id),
          }));
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee list could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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

      await api.post("/onboarding-tasks", payload);

      navigate("/admin/onboarding-tasks");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Onboarding task could not be created."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="onboarding-form-page">
      <div className="onboarding-form-header">
        <button
          type="button"
          className="onboarding-back-btn"
          onClick={() => navigate("/admin/onboarding-tasks")}
        >
          <ArrowLeft size={18} /> Back to Tasks
        </button>

        <h1>Create Onboarding Task</h1>
        <p>Enter the information for the new onboarding task.</p>
      </div>

      <form className="onboarding-form-card" onSubmit={handleSubmit}>
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        {loading ? (
          <p>Loading employees...</p>
        ) : (
          <>
            <div className="onboarding-form-grid">
              <label>
                Task Title *
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter task title"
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
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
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
                  placeholder="Describe the onboarding task..."
                  maxLength={1000}
                />
              </label>
            </div>

            <div className="onboarding-form-actions">
              <button
                type="button"
                className="onboarding-cancel-btn"
                onClick={() => navigate("/admin/onboarding-tasks")}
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
                {saving ? "Creating..." : "Create Task"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}

export default CreateOnboardingTask;

