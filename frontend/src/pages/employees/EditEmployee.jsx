import { useEffect, useState } from "react";

import "./EditEmployee.css";

import { Link, useNavigate, useParams } from "react-router-dom";

import Sidebar from "../../components/sidebar/Sidebar";

import Topbar from "../../components/topbar/Topbar";

import {
  ArrowLeft,
  UserRound,
  Mail,
  Building2,
} from "lucide-react";

import api from "../../api/axios";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const storedRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  const roles = Array.isArray(storedRoles) ? storedRoles : [storedRoles];
  const isAdmin = roles.includes("ADMIN");

  const [employee, setEmployee] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    nationalId: "",
    employeeNumber: "",
    email: "",
    phoneNumber: "",
    address: "",
    gender: "NOT_SPECIFIED",
    departmentId: "",
    position: "",
    hireDate: "",
    terminationDate: "",
    status: "ACTIVE",
    userId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeeResponse, departmentResponse] =
          await Promise.all([
            api.get(`/employees/${id}`),
            api.get("/departments"),
          ]);

        const data = employeeResponse.data;

        setEmployee(data);
        setDepartments(departmentResponse.data);

        if (isAdmin) {
          const userResponse = await api.get("/users");

          setUsers(
            userResponse.data.filter(
              (user) => user.enabled || user.id === data.userId
            )
          );
        }

        setFormData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          nationalId: data.nationalId || "",
          employeeNumber: data.employeeNumber || "",
          email: data.email || "",
          phoneNumber: data.phoneNumber || "",
          address: data.address || "",
          gender: data.gender || "NOT_SPECIFIED",
          departmentId: data.departmentId
            ? String(data.departmentId)
            : "",
          position: data.position || "",
          hireDate: data.hireDate || "",
          terminationDate: data.terminationDate || "",
          status: data.status || "ACTIVE",
          userId: isAdmin && data.userId
            ? String(data.userId)
            : "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Employee information could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, isAdmin]);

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

    if (!/^\d{11}$/.test(formData.nationalId)) {
      setError("National ID must contain exactly 11 digits.");
      return;
    }

    if (formData.hireDate > new Date().toISOString().split("T")[0]) {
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

    const payload = {
      ...formData,
      departmentId: formData.departmentId
        ? Number(formData.departmentId)
        : null,
      userId: isAdmin && formData.userId
        ? Number(formData.userId)
        : null,
    };

    setSaving(true);

    try {
      await api.put(`/employees/${id}`, payload);
      alert("Employee updated successfully.");
      navigate(`/employees/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Employee could not be updated. Please check the information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Topbar
            title="Edit Employee"
            subtitle="Update employee information and employment details."
          />
          <section className="dashboard-content">
            <p>Loading employee information...</p>
          </section>
        </main>
      </div>
    );
  }

  if (error && !employee) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Topbar
            title="Edit Employee"
            subtitle="Update employee information and employment details."
          />
          <section className="dashboard-content">
            <p>{error}</p>
            <Link to="/employees" className="edit-back-employees-button">
              <ArrowLeft size={16} />
              Back to Employees
            </Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Edit Employee"
          subtitle="Update employee information and employment details."
        />

        <section className="dashboard-content">
          <div className="edit-employee-top-actions">
            <div className="edit-employee-breadcrumb">
              <Link to="/employees">Employees</Link>
              <span>/</span>
              <span>
                {employee.firstName} {employee.lastName}
              </span>
              <span>/</span>
              <strong>Edit Employee</strong>
            </div>

            <Link
              to={`/employees/${id}`}
              className="edit-back-employees-button"
            >
              <ArrowLeft size={16} />
              Back to Employee Details
            </Link>
          </div>

          <div className="edit-employee-heading">
            <div>
              <h2>Edit Employee Information</h2>
              <p>
                Modify the employee's personal and professional details.
              </p>
            </div>

            <span className="edit-employee-id">
              {employee.employeeNumber || `EMP${employee.id}`}
            </span>
          </div>

          <form className="edit-employee-form" onSubmit={handleSubmit}>
            {error && <div className="form-error">{error}</div>}

            <div className="edit-form-section">
              <div className="edit-form-section-heading">
                <div className="edit-section-icon">
                  <UserRound size={20} />
                </div>
                <div>
                  <h3>Personal Information</h3>
                  <p>Basic information about the employee.</p>
                </div>
              </div>

              <div className="edit-form-grid">
                <div className="edit-form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    maxLength={50}
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    maxLength={50}
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>National ID *</label>
                  <input
                    type="text"
                    name="nationalId"
                    value={formData.nationalId}
                    onChange={handleChange}
                    maxLength={11}
                    inputMode="numeric"
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>Employee Number *</label>
                  <input
                    type="text"
                    name="employeeNumber"
                    value={formData.employeeNumber}
                    onChange={handleChange}
                    maxLength={20}
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="NOT_SPECIFIED">Not Specified</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="edit-form-section">
              <div className="edit-form-section-heading">
                <div className="edit-section-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>Contact Information</h3>
                  <p>Employee contact details and address.</p>
                </div>
              </div>

              <div className="edit-form-grid">
                <div className="edit-form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    maxLength={20}
                    required
                  />
                </div>

                <div className="edit-form-group full-width">
                  <label>Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    maxLength={250}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="edit-form-section">
              <div className="edit-form-section-heading">
                <div className="edit-section-icon">
                  <Building2 size={20} />
                </div>
                <div>
                  <h3>Employment Information</h3>
                  <p>Department, position and employment details.</p>
                </div>
              </div>

              <div className="edit-form-grid">
                <div className="edit-form-group">
                  <label>Department</label>
                  <select
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleChange}
                  >
                    <option value="">No Department</option>
                    {departments.map((department) => (
                      <option
                        key={department.id}
                        value={String(department.id)}
                      >
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="edit-form-group">
                  <label>Position *</label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>Hire Date *</label>
                  <input
                    type="date"
                    name="hireDate"
                    value={formData.hireDate}
                    onChange={handleChange}
                    max={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                <div className="edit-form-group">
                  <label>Termination Date</label>
                  <input
                    type="date"
                    name="terminationDate"
                    value={formData.terminationDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="edit-form-group">
                  <label>Employment Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="ON_LEAVE">On Leave</option>
                    <option value="TERMINATED">Terminated</option>
                  </select>
                </div>

                {isAdmin && (
                  <div className="edit-form-group">
                    <label>Linked User Account</label>
                    <select
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                    >
                      <option value="">No User Account</option>
                      {users.map((user) => (
                        <option key={user.id} value={String(user.id)}>
                          {user.username} ({user.email})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="edit-form-actions">
              <Link to={`/employees/${id}`} className="edit-cancel-button">
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-save-button"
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

export default EditEmployee;