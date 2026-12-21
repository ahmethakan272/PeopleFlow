
import { useEffect, useState } from "react";
import "./CreateLeaveRequest.css";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { ArrowLeft } from "lucide-react";
import api from "../../api/axios";

const leaveTypes = [
  { value: "ANNUAL", label: "Annual Leave" },
  { value: "SICK", label: "Sick Leave" },
  { value: "MATERNITY", label: "Maternity Leave" },
  { value: "PATERNITY", label: "Paternity Leave" },
  { value: "UNPAID", label: "Unpaid Leave" },
  { value: "MARRIAGE", label: "Marriage Leave" },
  { value: "BEREAVEMENT", label: "Bereavement Leave" },
  { value: "OTHER", label: "Other" },
];

function CreateLeaveRequest() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    employeeId: "",
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [loadingEmployees, setLoadingEmployees] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoadingEmployees(true);
        const response = await api.get("/employees");
        setEmployees(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Çalışan listesi yüklenemedi."
        );
      } finally {
        setLoadingEmployees(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.employeeId) {
      setError("Lütfen bir çalışan seçin.");
      return;
    }

    if (formData.startDate > formData.endDate) {
      setError("Başlangıç tarihi bitiş tarihinden sonra olamaz.");
      return;
    }

    const payload = {
      employeeId: Number(formData.employeeId),
      leaveType: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason.trim(),
    };

    try {
      setSubmitting(true);

      await api.post("/leave-requests", payload);

      alert("İzin talebi başarıyla oluşturuldu.");
      navigate("/leaves");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "İzin talebi oluşturulurken bir hata oluştu."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-leave-main">
        <Topbar
          title="Create Leave Request"
          subtitle="Submit a new employee leave application"
        />

        <div className="create-leave-content">
          <div className="create-leave-top-actions">
            <div className="create-leave-breadcrumb">
              <span>Leave Management</span>
              <span>/</span>
              <strong>New Leave Request</strong>
            </div>

            <Link to="/leaves" className="create-leave-back-button">
              <ArrowLeft size={16} />
              Back to Leave Requests
            </Link>
          </div>

          <div className="create-leave-heading">
            <h1>New Leave Request</h1>
            <p>
              Fill in the details below to submit a leave application.
            </p>
          </div>

          <form className="create-leave-form" onSubmit={handleSubmit}>
            <section className="create-leave-section">
              <div className="create-leave-section-heading">
                <h2>Employee Information</h2>
                <p>Select the employee submitting this leave request.</p>
              </div>

              <div className="create-leave-grid">
                <div className="create-leave-field full-width">
                  <label>Employee *</label>
                  <select
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    required
                    disabled={loadingEmployees}
                  >
                    <option value="">
                      {loadingEmployees
                        ? "Loading employees..."
                        : "Select employee"}
                    </option>

                    {employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>
                        {employee.firstName} {employee.lastName} -{" "}
                        {employee.employeeNumber}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <section className="create-leave-section">
              <div className="create-leave-section-heading">
                <h2>Leave Details</h2>
                <p>
                  Provide the type, dates, and reason for your leave.
                </p>
              </div>

              <div className="create-leave-grid">
                <div className="create-leave-field">
                  <label>Leave Type *</label>
                  <select
                    name="leaveType"
                    value={formData.leaveType}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Select leave type
                    </option>

                    {leaveTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="create-leave-field">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="create-leave-field">
                  <label>End Date *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    min={formData.startDate || undefined}
                    required
                  />
                </div>

                <div className="create-leave-field full-width">
                  <label>Reason for Leave *</label>
                  <textarea
                    name="reason"
                    rows="5"
                    maxLength={500}
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Explain the reason for your leave request..."
                    required
                  />
                </div>
              </div>
            </section>

            {error && (
              <div className="create-leave-info">
                <strong>Error:</strong>
                <p>{error}</p>
              </div>
            )}

            <div className="create-leave-info">
              <strong>Important:</strong>
              <p>
                Your leave request will be submitted with Pending status.
                You can follow its status from your leave requests.
              </p>
            </div>

            <div className="create-leave-actions">
              <Link to="/leaves" className="create-leave-cancel">
                Cancel
              </Link>

              <button
                type="submit"
                className="create-leave-submit"
                disabled={submitting || loadingEmployees}
              >
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreateLeaveRequest;
