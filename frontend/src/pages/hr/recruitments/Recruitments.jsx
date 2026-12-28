
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus, Search, Eye, Edit, Trash2, BriefcaseBusiness, Users
} from "lucide-react";
import {
  getRecruitments,
  deleteRecruitment,
} from "./recruitmentData";
import "./Recruitments.css";

function Recruitments() {
  const navigate = useNavigate();
  const [recruitments, setRecruitments] = useState(getRecruitments());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredRecruitments = recruitments.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.jobTitle.toLowerCase().includes(search) ||
      item.department.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recruitment?"
    );

    if (!confirmed) return;

    deleteRecruitment(id);
    setRecruitments(getRecruitments());
  };

  const openCount = recruitments.filter(
    (item) => item.status === "Open"
  ).length;

  const totalApplicants = recruitments.reduce(
    (total, item) => total + Number(item.applicants || 0),
    0
  );

  return (
    <div className="hr-recruitments-page">
      <div className="hr-recruitments-header">
        <div>
          <h1>Recruitments</h1>
          <p>Manage job openings and recruitment processes.</p>
        </div>

        <button
          className="hr-recruitment-add-btn"
          onClick={() => navigate("/hr/recruitments/create")}
        >
          <Plus size={18} />
          Add Recruitment
        </button>
      </div>

      <div className="hr-recruitment-stats">
        <div className="hr-recruitment-stat-card">
          <div className="hr-recruitment-stat-icon blue">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <span>Total Job Openings</span>
            <strong>{recruitments.length}</strong>
          </div>
        </div>

        <div className="hr-recruitment-stat-card">
          <div className="hr-recruitment-stat-icon green">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <span>Open Positions</span>
            <strong>{openCount}</strong>
          </div>
        </div>

        <div className="hr-recruitment-stat-card">
          <div className="hr-recruitment-stat-icon purple">
            <Users size={22} />
          </div>
          <div>
            <span>Total Applicants</span>
            <strong>{totalApplicants}</strong>
          </div>
        </div>
      </div>

      <div className="hr-recruitment-content">
        <div className="hr-recruitment-toolbar">
          <div className="hr-recruitment-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search job title, department or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>

        <div className="hr-recruitment-table-wrapper">
          <table className="hr-recruitment-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Employment Type</th>
                <th>Location</th>
                <th>Openings</th>
                <th>Applicants</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecruitments.length > 0 ? (
                filteredRecruitments.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="hr-recruitment-job">
                        <div className="hr-recruitment-avatar">
                          <BriefcaseBusiness size={18} />
                        </div>
                        <strong>{item.jobTitle}</strong>
                      </div>
                    </td>

                    <td>{item.department}</td>
                    <td>{item.employmentType}</td>
                    <td>{item.location}</td>
                    <td>{item.openings}</td>
                    <td>{item.applicants}</td>
                    <td>{item.deadline}</td>

                    <td>
                      <span
                        className={`hr-recruitment-status ${item.status.toLowerCase().replace(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <div className="hr-recruitment-actions">
                        <button
                          title="View"
                          onClick={() =>
                            navigate(`/hr/recruitments/${item.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() =>
                            navigate(`/hr/recruitments/${item.id}/edit`)
                          }
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          title="Delete"
                          className="delete"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="hr-recruitment-empty">
                    No recruitment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Recruitments;
