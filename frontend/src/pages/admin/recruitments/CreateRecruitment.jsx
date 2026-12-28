import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./RecruitmentForm.css";

const emptyForm = {
  candidateFirstName: "",
  candidateLastName: "",
  email: "",
  phoneNumber: "",
  appliedPosition: "",
  applicationDate: "",
  interviewDate: "",
  status: "APPLIED",
  notes: "",
  positionId: "",
  reviewerId: "",
};

const statusOptions = [
  ["APPLIED", "Applied"],
  ["UNDER_REVIEW", "Under Review"],
  ["INTERVIEW_SCHEDULED", "Interview Scheduled"],
  ["INTERVIEWED", "Interviewed"],
  ["OFFER_SENT", "Offer Sent"],
  ["HIRED", "Hired"],
  ["REJECTED", "Rejected"],
  ["WITHDRAWN", "Withdrawn"],
];

function CreateRecruitment() {
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [positions, setPositions] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOptions = async () => {
      setLoading(true);
      setError("");

      try {
        const [positionResponse, employeeResponse] = await Promise.all([
          api.get("/positions/active"),
          api.get("/employees"),
        ]);

        setPositions(positionResponse.data || []);
        setEmployees(employeeResponse.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Position and employee information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.candidateFirstName.trim() || !form.candidateLastName.trim()) {
      setError("Candidate first and last names are required.");
      return;
    }

    if (form.interviewDate && form.interviewDate < form.applicationDate) {
      setError("Interview date cannot be before application date.");
      return;
    }

    if (form.notes.length > 1000) {
      setError("Notes can contain at most 1000 characters.");
      return;
    }

    const requestData = {
      candidateFirstName: form.candidateFirstName.trim(),
      candidateLastName: form.candidateLastName.trim(),
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim() || null,
      appliedPosition: form.appliedPosition.trim() || null,
      applicationDate: form.applicationDate,
      interviewDate: form.interviewDate || null,
      status: form.status,
      notes: form.notes.trim() || null,
      positionId: form.positionId ? Number(form.positionId) : null,
      reviewerId: form.reviewerId ? Number(form.reviewerId) : null,
    };

    setSubmitting(true);

    try {
      await api.post("/recruitments", requestData);
      navigate("/admin/recruitments");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Candidate could not be created. Please check the information."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="recruitment-form-page">
      <button
        type="button"
        className="recruitment-form-back"
        onClick={() => navigate("/admin/recruitments")}
      >
        ← Back to Recruitments
      </button>

      <div className="recruitment-form-header">
        <h1>Add Candidate</h1>
        <p>Create a new candidate application.</p>
      </div>

      <div className="recruitment-form-card">
        <h2>Candidate Information</h2>

        {error && <div className="recruitment-form-error">{error}</div>}

        {loading ? (
          <p>Loading form options...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="recruitment-form-grid">
              <label>
                First Name
                <input
                  name="candidateFirstName"
                  value={form.candidateFirstName}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Last Name
                <input
                  name="candidateLastName"
                  value={form.candidateLastName}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={150}
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  maxLength={20}
                />
              </label>

              <label>
                Applied Position
                <input
                  name="appliedPosition"
                  value={form.appliedPosition}
                  onChange={handleChange}
                  maxLength={100}
                  placeholder="e.g. Frontend Developer"
                />
              </label>

              <label>
                Related Position
                <select
                  name="positionId"
                  value={form.positionId}
                  onChange={handleChange}
                >
                  <option value="">No linked position</option>
                  {positions.map((position) => (
                    <option key={position.id} value={position.id}>
                      {position.title}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Reviewer
                <select
                  name="reviewerId"
                  value={form.reviewerId}
                  onChange={handleChange}
                >
                  <option value="">No reviewer assigned</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.firstName} {employee.lastName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Application Date
                <input
                  name="applicationDate"
                  type="date"
                  value={form.applicationDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Interview Date
                <input
                  name="interviewDate"
                  type="date"
                  value={form.interviewDate}
                  onChange={handleChange}
                />
              </label>

              <label className="recruitment-full-field">
                Application Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  required
                >
                  {statusOptions.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="recruitment-full-field">
                Notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  maxLength={1000}
                  rows={4}
                />
              </label>
            </div>

            <div className="recruitment-form-actions">
              <button
                type="button"
                className="recruitment-form-cancel"
                onClick={() => navigate("/admin/recruitments")}
                disabled={submitting}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="recruitment-form-submit"
                disabled={submitting}
              >
                {submitting ? "Saving..." : "Add Candidate"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default CreateRecruitment;