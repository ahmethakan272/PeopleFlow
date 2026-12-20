
import {
  UserRound,
  Mail,
  Building2,
  ArrowLeft,
} from "lucide-react";

import "./AddEmployee.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";

function AddEmployee() {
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

          <form className="add-employee-form">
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
                  <input type="text" placeholder="Enter first name" />
                </div>

                <div className="employee-form-group">
                  <label>Last Name *</label>
                  <input type="text" placeholder="Enter last name" />
                </div>

                <div className="employee-form-group">
                  <label>Date of Birth</label>
                  <input type="date" />
                </div>

                <div className="employee-form-group">
                  <label>Gender</label>
                  <select defaultValue="">
                    <option value="" disabled>Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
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
                    placeholder="example@company.com"
                  />
                </div>

                <div className="employee-form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+90 5XX XXX XX XX"
                  />
                </div>

                <div className="employee-form-group full-width">
                  <label>Address</label>
                  <input
                    type="text"
                    placeholder="Enter full address"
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
                  <label>Department *</label>
                  <select defaultValue="">
                    <option value="" disabled>Select department</option>
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Marketing</option>
                    <option>Finance</option>
                    <option>Sales</option>
                    <option>Operations</option>
                  </select>
                </div>

                <div className="employee-form-group">
                  <label>Position *</label>
                  <input
                    type="text"
                    placeholder="Enter job position"
                  />
                </div>

                <div className="employee-form-group">
                  <label>Hire Date *</label>
                  <input type="date" />
                </div>

                <div className="employee-form-group">
                  <label>Employment Type</label>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select employment type
                    </option>
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Contract</option>
                    <option>Intern</option>
                  </select>
                </div>

                <div className="employee-form-group">
                  <label>Salary</label>
                  <input type="number" placeholder="Enter salary" />
                </div>

                <div className="employee-form-group">
                  <label>Employment Status</label>
                  <select defaultValue="Active">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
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
              >
                Save Employee
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddEmployee;
