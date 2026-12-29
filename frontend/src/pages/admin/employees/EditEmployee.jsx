
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../../api/axios";
import "./EmployeeForm.css";

function EditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(null);
  const [positions, setPositions] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          employeeResponse,
          positionResponse,
          departmentResponse,
          userResponse,
        ] = await Promise.all([
          api.get(`/employees/${id}`),
          api.get("/positions/active"),
          api.get("/departments"),
          api.get("/users"),
        ]);

        const employee = employeeResponse.data;

        const availableUsers = userResponse.data.filter(
          (user) => !user.employee || user.id === employee.userId
        );

        setUsers(availableUsers);
        setPositions(positionResponse.data);
        setDepartments(departmentResponse.data);

        setFormData({
          firstName: employee.firstName || "",
          lastName: employee.lastName || "",
          nationalId: employee.nationalId || "",
          employeeNumber: employee.employeeNumber || "",
          email: employee.email || "",
          phoneNumber: employee.phoneNumber || "",
          positionId: employee.positionId?.toString() || "",
          departmentId: employee.departmentId?.toString() || "",
          userId: employee.userId?.toString() || "",
          hireDate: employee.hireDate || "",
          terminationDate: employee.terminationDate || "",
          address: employee.address || "",
          gender: employee.gender || "",
          status: employee.status || "ACTIVE",
        });
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            err.response?.data?.message ||
            "Failed to load employee information."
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
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^[0-9]{11}$/.test(formData.nationalId)) {
      setError("National ID must contain exactly 11 digits.");
      return;
    }

    if (formData.hireDate > new Date().toISOString().slice(0, 10)) {
      setError("Hire date cannot be in the future.");
      return;
    }

    if (
      formData.terminationDate &&
      formData.terminationDate < formData.hireDate
    ) {
      setError("Termination date cannot be before hire date.");
      return;
    }

    const requestData = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      nationalId: formData.nationalId.trim(),
      employeeNumber: formData.employeeNumber.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      positionId: formData.positionId ? Number(formData.positionId) : null,
      departmentId: formData.departmentId
        ? Number(formData.departmentId)
        : null,
      userId: formData.userId ? Number(formData.userId) : null,
      hireDate: formData.hireDate,
      terminationDate: formData.terminationDate || null,
      address: formData.address.trim(),
      gender: formData.gender,
      status: formData.status,
    };

    try {
      setSaving(true);
      await api.put(`/employees/${id}`, requestData);
      navigate(`/admin/employees/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update employee. Please check the information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="employee-form-page">Loading...</div>;
  }

  if (notFound) {
    return (
      <div className="employee-form-page">
        <h2>Employee not found.</h2>
        <button
          className="employee-back-btn"
          onClick={() => navigate("/admin/employees")}
        >
          <ArrowLeft size={17} /> Back to Employees
        </button>
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="employee-form-page">
        <p className="employee-form-error">
          {error || "Employee information could not be loaded."}
        </p>
        <button
          className="employee-back-btn"
          onClick={() => navigate("/admin/employees")}
        >
          <ArrowLeft size={17} /> Back to Employees
        </button>
      </div>
    );
  }

  return (
    <div className="employee-form-page">
      <button
        className="employee-back-btn"
        onClick={() => navigate(`/admin/employees/${id}`)}
      >
        <ArrowLeft size={17} /> Back to Details
      </button>

      <div className="employee-form-heading">
        <div className="employee-form-heading-icon">
          <Save size={23} />
        </div>
        <div>
          <h1>Edit Employee</h1>
          <p>Update employee information.</p>
        </div>
      </div>

      <form className="employee-form-card" onSubmit={handleSubmit}>
        <h2>Personal & Employment Information</h2>
        <p className="employee-form-description">
          Update the employee's information below.
        </p>

        <div className="employee-form-grid">
          <label>
            First Name *
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              maxLength={50}
              required
            />
          </label>

          <label>
            Last Name *
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              maxLength={50}
              required
            />
          </label>

          <label>
            National ID *
            <input
              name="nationalId"
              value={formData.nationalId}
              onChange={handleChange}
              maxLength={11}
              inputMode="numeric"
              pattern="[0-9]{11}"
              required
            />
          </label>

          <label>
            Employee Number *
            <input
              name="employeeNumber"
              value={formData.employeeNumber}
              onChange={handleChange}
              maxLength={20}
              required
            />
          </label>

          <label>
            Email Address *
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </label>

          <label>
            Phone Number *
            <input
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              maxLength={20}
              required
            />
          </label>

          <label>
            Position
            <select
              name="positionId"
              value={formData.positionId}
              onChange={handleChange}
            >
              <option value="">Select Position</option>
              {positions.map((position) => (
                <option key={position.id} value={position.id}>
                  {position.title}
                </option>
              ))}
            </select>
          </label>

          <label>
            Department
            <select
              name="departmentId"
              value={formData.departmentId}
              onChange={handleChange}
            >
              <option value="">Select Department</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            User Account (Optional)
            <select
              name="userId"
              value={formData.userId}
              onChange={handleChange}
            >
              <option value="">No linked user account</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.username} - {user.email} (ID: {user.id})
                </option>
              ))}
            </select>
          </label>

          <label>
            Hire Date *
            <input
              type="date"
              name="hireDate"
              value={formData.hireDate}
              onChange={handleChange}
              max={new Date().toISOString().slice(0, 10)}
              required
            />
          </label>

          <label>
            Termination Date
            <input
              type="date"
              name="terminationDate"
              value={formData.terminationDate}
              onChange={handleChange}
              min={formData.hireDate || undefined}
            />
          </label>

          <label>
            Gender *
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </label>

          <label>
            Employment Status *
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="ON_LEAVE">On Leave</option>
              <option value="TERMINATED">Terminated</option>
            </select>
          </label>

          <label className="employee-form-full">
            Address *
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              maxLength={250}
              rows="3"
              required
            />
          </label>
        </div>

        {error && <p className="employee-form-error">{error}</p>}

        <div className="employee-form-actions">
          <button
            type="button"
            className="employee-form-cancel"
            onClick={() => navigate(`/admin/employees/${id}`)}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="employee-form-submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditEmployee;
