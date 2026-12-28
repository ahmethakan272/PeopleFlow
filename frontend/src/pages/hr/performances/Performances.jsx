
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  Star,
  Users,
  ClipboardCheck,
  Clock,
} from "lucide-react";
import {
  getPerformances,
  deletePerformance,
} from "./performanceData";
import "./Performances.css";

function Performances() {
  const navigate = useNavigate();

  const [performances, setPerformances] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadData = () => setPerformances(getPerformances());

  useEffect(() => {
    loadData();
  }, []);

  const filteredPerformances = useMemo(() => {
    return performances.filter((item) => {
      const searchText = `${item.employeeName} ${item.employeeId} ${item.department} ${item.reviewer}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [performances, search, statusFilter]);

  const completedCount = performances.filter(
    (item) => item.status === "Completed"
  ).length;

  const pendingCount = performances.filter(
    (item) => item.status === "Pending"
  ).length;

  const ratedPerformances = performances.filter(
    (item) => item.status === "Completed" && item.score > 0
  );

  const averageScore = ratedPerformances.length
    ? (
        ratedPerformances.reduce((total, item) => total + Number(item.score), 0) /
        ratedPerformances.length
      ).toFixed(1)
    : "0.0";

  const handleDelete = (id) => {
    if (!window.confirm("Delete this performance evaluation?")) return;

    deletePerformance(id);
    loadData();
  };

  return (
    <div className="hr-performances-page">
      <div className="hr-performances-header">
        <div>
          <h1>Performance Management</h1>
          <p>Monitor and manage employee performance evaluations.</p>
        </div>

        <button
          className="hr-performances-add"
          onClick={() => navigate("/hr/performances/create")}
        >
          <Plus size={18} />
          Add Evaluation
        </button>
      </div>

      <div className="hr-performances-stats">
        <div className="hr-performance-stat">
          <Users size={22} />
          <div>
            <span>Total Evaluations</span>
            <strong>{performances.length}</strong>
          </div>
        </div>

        <div className="hr-performance-stat">
          <ClipboardCheck size={22} />
          <div>
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

        <div className="hr-performance-stat">
          <Clock size={22} />
          <div>
            <span>Pending</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>

        <div className="hr-performance-stat">
          <Star size={22} />
          <div>
            <span>Average Score</span>
            <strong>{averageScore}/100</strong>
          </div>
        </div>
      </div>

      <div className="hr-performances-toolbar">
        <div className="hr-performances-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee, department or reviewer..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      <div className="hr-performances-table-card">
        <div className="hr-performances-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Reviewer</th>
                <th>Review Period</th>
                <th>Score</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPerformances.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.employeeName}</strong>
                    <small>{item.employeeId}</small>
                  </td>

                  <td>{item.department}</td>
                  <td>{item.reviewer}</td>
                  <td>{item.reviewPeriod}</td>
                  <td>{item.status === "Completed" ? `${item.score}/100` : "—"}</td>
                  <td>{item.rating}</td>

                  <td>
                    <span className={`hr-performance-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="hr-performance-actions">
                      <button
                        title="Details"
                        onClick={() => navigate(`/hr/performances/${item.id}`)}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => navigate(`/hr/performances/${item.id}/edit`)}
                      >
                        <Edit size={17} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPerformances.length === 0 && (
                <tr>
                  <td colSpan="8" className="hr-performance-empty">
                    No performance evaluations found.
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

export default Performances;
