import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRecruitments, getRecruitmentStats } from "./recruitmentData";
import "./Recruitments.css";

function Recruitments() {
  const navigate = useNavigate();

  const [recruitments] = useState(() => getRecruitments());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const stats = useMemo(() => getRecruitmentStats(), []);

  const filteredRecruitments = recruitments.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.id.toLowerCase().includes(search) ||
      item.position.toLowerCase().includes(search) ||
      item.department.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const departments = [
    ...new Set(recruitments.map((item) => item.department)),
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "Open":
        return "recruitment-status-open";
      case "Closed":
        return "recruitment-status-closed";
      case "On Hold":
        return "recruitment-status-hold";
      default:
        return "";
    }
  };

  return (
    <div className="recruitments-page">
      <div className="recruitments-header">
        <div>
          <h1>Recruitments</h1>
          <p>View recruitment announcements and application processes.</p>
        </div>
      </div>

      <div className="recruitment-stats">
        <div className="recruitment-stat-card">
          <span>Total Positions</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="recruitment-stat-card">
          <span>Open Positions</span>
          <h2>{stats.open}</h2>
        </div>

        <div className="recruitment-stat-card">
          <span>Closed Positions</span>
          <h2>{stats.closed}</h2>
        </div>

        <div className="recruitment-stat-card">
          <span>On Hold</span>
          <h2>{stats.onHold}</h2>
        </div>

        <div className="recruitment-stat-card">
          <span>Total Applicants</span>
          <h2>{stats.totalApplicants}</h2>
        </div>
      </div>

      <div className="recruitments-filters">
        <input
          type="text"
          placeholder="Search position, department or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
          <option value="On Hold">On Hold</option>
        </select>

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
      </div>

      <div className="recruitments-table-container">
        <table className="recruitments-table">
          <thead>
            <tr>
              <th>Position</th>
              <th>Department</th>
              <th>Location</th>
              <th>Employment Type</th>
              <th>Applicants</th>
              <th>Closing Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRecruitments.length > 0 ? (
              filteredRecruitments.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.position}</strong>
                    <small>{item.id}</small>
                  </td>
                  <td>{item.department}</td>
                  <td>{item.location}</td>
                  <td>{item.employmentType}</td>
                  <td>{item.applicants}</td>
                  <td>{item.closingDate}</td>
                  <td>
                    <span className={`recruitment-status ${getStatusClass(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="recruitment-view-btn"
                      onClick={() =>
                        navigate(`/manager/recruitments/${item.id}`)
                      }
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="recruitment-empty">
                  No recruitment records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Recruitments;