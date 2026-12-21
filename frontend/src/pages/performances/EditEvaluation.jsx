import "./EditEvaluation.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

function EditEvaluation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    evaluationPeriod: "QUARTERLY",
    evaluationDate: "",
    periodStartDate: "",
    periodEndDate: "",
    productivityScore: 5,
    workQualityScore: 5,
    teamworkScore: 5,
    communicationScore: 5,
    responsibilityScore: 5,
    problemSolvingScore: 5,
    disciplineScore: 5,
    strengths: "",
    areasForImprovement: "",
    comment: "",
  });

  const criteria = [
    { label: "Productivity", name: "productivityScore" },
    { label: "Work Quality", name: "workQualityScore" },
    { label: "Teamwork", name: "teamworkScore" },
    { label: "Communication", name: "communicationScore" },
    { label: "Responsibility", name: "responsibilityScore" },
    { label: "Problem Solving", name: "problemSolvingScore" },
    { label: "Discipline", name: "disciplineScore" },
  ];

  useEffect(() => {
    const fetchEvaluation = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/performance-evaluations/${id}`
        );

        const data = response.data;
        setEvaluation(data);

        setFormData({
          evaluationPeriod: data.evaluationPeriod || "QUARTERLY",
          evaluationDate: data.evaluationDate || "",
          periodStartDate: data.periodStartDate || "",
          periodEndDate: data.periodEndDate || "",
          productivityScore: data.productivityScore ?? 5,
          workQualityScore: data.workQualityScore ?? 5,
          teamworkScore: data.teamworkScore ?? 5,
          communicationScore: data.communicationScore ?? 5,
          responsibilityScore: data.responsibilityScore ?? 5,
          problemSolvingScore: data.problemSolvingScore ?? 5,
          disciplineScore: data.disciplineScore ?? 5,
          strengths: data.strengths || "",
          areasForImprovement: data.areasForImprovement || "",
          comment: data.comment || "",
        });
      } catch (err) {
        console.error("Evaluation could not be loaded:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load performance evaluation."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluation();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name.toLowerCase().includes("score")
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await api.put(`/performance-evaluations/${id}`, {
        ...formData,
      });

      navigate(`/performance/${id}`);
    } catch (err) {
      console.error("Evaluation update failed:", err);
      setError(
        err.response?.data?.message ||
          "Failed to update performance evaluation."
      );
    } finally {
      setSaving(false);
    }
  };

  const formatEvaluationId = (evaluationId) => {
    if (!evaluationId) return "-";

    const year = evaluation?.evaluationDate
      ? evaluation.evaluationDate.substring(0, 4)
      : new Date().getFullYear();

    return `EVAL-${year}-${String(evaluationId).padStart(3, "0")}`;
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="edit-evaluation-main">
          <Topbar
            title="Edit Evaluation"
            subtitle="Update employee performance evaluation details"
          />
          <section className="edit-evaluation-content">
            <p>Loading evaluation...</p>
          </section>
        </main>
      </div>
    );
  }

  if (!evaluation) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="edit-evaluation-main">
          <Topbar
            title="Edit Evaluation"
            subtitle="Update employee performance evaluation details"
          />
          <section className="edit-evaluation-content">
            <p>{error || "Evaluation not found."}</p>
            <Link to="/performance">Back to Performance Evaluations</Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="edit-evaluation-main">
        <Topbar
          title="Edit Evaluation"
          subtitle="Update employee performance evaluation details"
        />

        <section className="edit-evaluation-content">
          <div className="edit-evaluation-top-actions">
            <div className="edit-evaluation-breadcrumb">
              <Link to="/performance">Performance Evaluations</Link>
              <span>/</span>
              <Link to={`/performance/${id}`}>Evaluation Details</Link>
              <span>/</span>
              <strong>Edit Evaluation</strong>
            </div>

            <Link
              to={`/performance/${id}`}
              className="edit-evaluation-back-btn"
            >
              <ArrowLeft size={16} />
              Back to Performance Details
            </Link>
          </div>

          <div className="edit-evaluation-heading">
            <div>
              <h1>Edit Performance Evaluation</h1>
              <p>Evaluation ID: {formatEvaluationId(id)}</p>
            </div>
          </div>

          {error && (
            <div className="edit-evaluation-error">
              {error}
            </div>
          )}

          <form
            className="edit-evaluation-form"
            onSubmit={handleSubmit}
          >
            <div className="edit-evaluation-form-section">
              <div className="edit-evaluation-section-heading">
                <h2>Employee Information</h2>
                <p>Employee and reviewer information for this evaluation.</p>
              </div>

              <div className="edit-evaluation-fields">
                <div className="edit-evaluation-field">
                  <label>Employee</label>
                  <input
                    type="text"
                    value={evaluation.employeeName || "-"}
                    readOnly
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Employee Number</label>
                  <input
                    type="text"
                    value={evaluation.employeeNumber || "-"}
                    readOnly
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Reviewer</label>
                  <input
                    type="text"
                    value={evaluation.evaluatorName || "-"}
                    readOnly
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Reviewer Employee Number</label>
                  <input
                    type="text"
                    value={evaluation.evaluatorNumber || "-"}
                    readOnly
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Evaluation Period</label>
                  <select
                    name="evaluationPeriod"
                    value={formData.evaluationPeriod}
                    onChange={handleChange}
                    required
                  >
                    <option value="MONTHLY">Monthly</option>
                    <option value="QUARTERLY">Quarterly</option>
                    <option value="SEMI_ANNUALLY">Semi-Annually</option>
                    <option value="ANNUALLY">Annually</option>
                  </select>
                </div>

                <div className="edit-evaluation-field">
                  <label>Evaluation Date</label>
                  <input
                    type="date"
                    name="evaluationDate"
                    value={formData.evaluationDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Period Start Date</label>
                  <input
                    type="date"
                    name="periodStartDate"
                    value={formData.periodStartDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Period End Date</label>
                  <input
                    type="date"
                    name="periodEndDate"
                    value={formData.periodEndDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="edit-evaluation-form-section">
              <div className="edit-evaluation-section-heading">
                <h2>Performance Criteria</h2>
                <p>Update scores for each performance category (1–10).</p>
              </div>

              <div className="edit-evaluation-fields">
                {criteria.map((criterion) => (
                  <div
                    className="edit-evaluation-field"
                    key={criterion.name}
                  >
                    <label>{criterion.label}</label>
                    <select
                      name={criterion.name}
                      value={formData[criterion.name]}
                      onChange={handleChange}
                      required
                    >
                      {Array.from({ length: 10 }, (_, index) => (
                        <option
                          key={index + 1}
                          value={index + 1}
                        >
                          {index + 1} / 10
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="edit-evaluation-form-section">
              <div className="edit-evaluation-section-heading">
                <h2>Evaluation Feedback</h2>
                <p>Update reviewer feedback and development notes.</p>
              </div>

              <div className="edit-evaluation-feedback-fields">
                <div className="edit-evaluation-field">
                  <label>Strengths & Achievements</label>
                  <textarea
                    name="strengths"
                    rows="4"
                    maxLength={1000}
                    value={formData.strengths}
                    onChange={handleChange}
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Areas for Improvement</label>
                  <textarea
                    name="areasForImprovement"
                    rows="4"
                    maxLength={1000}
                    value={formData.areasForImprovement}
                    onChange={handleChange}
                  />
                </div>

                <div className="edit-evaluation-field">
                  <label>Overall Reviewer Comments</label>
                  <textarea
                    name="comment"
                    rows="5"
                    maxLength={500}
                    value={formData.comment}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="edit-evaluation-actions">
              <Link
                to={`/performance/${id}`}
                className="edit-evaluation-cancel"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-evaluation-save"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditEvaluation;