import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Building2,
  ArrowLeft,
} from "lucide-react";

import "./AddEmployee.css";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import api from "../../api/axios";

function AddEmployee() {
  const navigate = useNavigate();

  const storedRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  const roles = Array.isArray(storedRoles) ? storedRoles : [storedRoles];
  const isAdmin = roles.includes("ADMIN");

  const [departments, setDepartments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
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
    status: "ACTIVE",
    userId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const departmentResponse = await api.get("/departments");
        setDepartments(departmentResponse.data);

        if (isAdmin) {
          const userResponse = await api.get("/users");
          setUsers(userResponse.data.filter((user) => user.enabled));
        }
      } catch (err) {
        setError("Departments or users could not be loaded.");
      }
    };

    fetchData();
  }, [isAdmin]);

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

    const payload = {
      ...formData,
      departmentId: formData.departmentId
        ? Number(formData.departmentId)
        : null,
      userId: isAdmin && formData.userId
        ? Number(formData.userId)
        : null,
    };

    setLoading(true);

    try {
      await api.post("/employees", payload);
      alert("Employee created successfully.");
      navigate("/employees");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Employee could not be created. Please check the information."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar
          title="Add Employee"
          subtitle="Create a new employee record."
        />

        <section className="dashboard-content">
          <div className="add-employee-heading">
            <div>
              <h2>New Employee</h2>
              <p>
                Fill in the information below to add a new employee.
              </p>
            </div>

            <Link
              to="/employees"
              className="back-employees-button"
            >
              <ArrowLeft size={16} />
              Back to Employees
            </Link>
          </div>

          <form
            className="add-employee-form"
            onSubmit={handleSubmit}
          >
            {error && (
              <div className="form-error">
                {error}
              </div>
            )}

            <div className="employee-form-section">
              <div className="form-section-heading">
                <div className="form-section-icon">
                  <UserRound size={20} />
                </div>
                <div>
                  <h3>Personal Information</h3>
                  <p>Basic information about the employee.</p>
                </div>
              </div>

              <div className="employee-form-grid">
                <div className="employee-form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                    maxLength={50}
                    required
                  />
                </div>

                <div className="employee-form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                    maxLength={50}
                    required
                  />
                </div>

                <div className="employee-form-group">
                  <label>National ID *</label>
                  <input
                    type="text"
                    name="nationalId"
                    value={formData.nationalId}
                    onChange={handleChange}
                    placeholder="11-digit national ID"
                    maxLength={11}
                    inputMode="numeric"
                    required
                  />
                </div>

                <div className="employee-form-group">
                  <label>Employee Number *</label>
                  <input
                    type="text"
                    name="employeeNumber"
                    value={formData.employeeNumber}
                    onChange={handleChange}
                    placeholder="Enter employee number"
                    maxLength={20}
                    required
                  />
                </div>

                <div className="employee-form-group">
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

            <div className="employee-form-section">
              <div className="form-section-heading">
                <div className="form-section-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>Contact Information</h3>
                  <p>Employee contact details.</p>
                </div>
              </div>

              <div className="employee-form-grid">
                <div className="employee-form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@company.com"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="employee-form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="+90 5XX XXX XX XX"
                    maxLength={20}
                    required
                  />
                </div>

                <div className="employee-form-group full-width">
                  <label>Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter full address"
                    maxLength={250}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="employee-form-section">
              <div className="form-section-heading">
                <div className="form-section-icon">
                  <Building2 size={20} />
                </div>
                <div>
                  <h3>Employment Information</h3>
                  <p>Department, position and employment details.</p>
                </div>
              </div>

              <div className="employee-form-grid">
                <div className="employee-form-group">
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
                        value={department.id}
                      >
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="employee-form-group">
                  <label>Position *</label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    placeholder="Enter job position"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="employee-form-group">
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

                <div className="employee-form-group">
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
                  <div className="employee-form-group">
                    <label>Linked User Account</label>
                    <select
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                    >
                      <option value="">No User Account</option>

                      {users.map((user) => (
                        <option
                          key={user.id}
                          value={user.id}
                        >
                          {user.username} ({user.email})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="employee-form-actions">
              <Link
                to="/employees"
                className="cancel-employee-button"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="save-employee-button"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Employee"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddEmployee;