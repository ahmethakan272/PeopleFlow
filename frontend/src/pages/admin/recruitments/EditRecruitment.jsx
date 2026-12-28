import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./RecruitmentForm.css";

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

function EditRecruitment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [positions, setPositions] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const goBack = () => navigate("/admin/recruitments");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      setNotFound(false);

      try {
        const [candidateResponse, positionResponse, employeeResponse] =
          await Promise.all([
            api.get(`/recruitments/${id}`),
            api.get("/positions/active"),
            api.get("/employees"),
          ]);

        const candidate = candidateResponse.data;

        setForm({
          candidateFirstName: candidate.candidateFirstName || "",
          candidateLastName: candidate.candidateLastName || "",
          email: candidate.email || "",
          phoneNumber: candidate.phoneNumber || "",
          appliedPosition: candidate.appliedPosition || "",
          applicationDate: candidate.applicationDate || "",
          interviewDate: candidate.interviewDate || "",
          status: candidate.status || "APPLIED",
          notes: candidate.notes || "",
          positionId: candidate.positionId
            ? String(candidate.positionId)
            : "",
          reviewerId: candidate.reviewerId
            ? String(candidate.reviewerId)
            : "",
        });

        setPositions(positionResponse.data || []);
        setEmployees(employeeResponse.data || []);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
              "Candidate information could not be loaded."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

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

    setSaving(true);

    try {
      await api.put(`/recruitments/${id}`, requestData);
      goBack();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Candidate could not be updated. Please check the information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="recruitment-form-page">
        <button
          type="button"
          className="recruitment-form-back"
          onClick={goBack}
        >
          ← Back to Recruitments
        </button>

        <p>Loading candidate information...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="recruitment-not-found">
        <h2>Candidate not found</h2>
        <button
          type="button"
          className="recruitment-form-back"
          onClick={goBack}
        >
          ← Back to Recruitments
        </button>
      </div>
    );
  }

  if (!form) return null;

  return (
    <div className="recruitment-form-page">
      <button
        type="button"
        className="recruitment-form-back"
        onClick={goBack}
      >
        ← Back to Recruitments
      </button>

      <div className="recruitment-form-header">
        <h1>Edit Candidate</h1>
        <p>Update candidate application information.</p>
      </div>

      <div className="recruitment-form-card">
        <h2>Candidate Information</h2>

        {error && <div className="recruitment-form-error">{error}</div>}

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
              onClick={goBack}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="recruitment-form-submit"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditRecruitment;