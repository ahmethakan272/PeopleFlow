import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Network,
  Users,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Positions.css";

function Positions() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const canManage = roles.some((role) =>
    ["ADMIN", "HR"].includes(role)
  );
  const canDelete = roles.includes("ADMIN");

  const [positions, setPositions] = useState([]);
  const [employeeCounts, setEmployeeCounts] = useState({});
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/positions");
        const positionList = response.data;

        setPositions(positionList);

        const countResults = await Promise.allSettled(
          positionList.map((position) =>
            api.get(`/positions/${position.id}/employee-count`)
          )
        );

        const counts = {};

        countResults.forEach((result, index) => {
          if (result.status === "fulfilled") {
            counts[positionList[index].id] = result.value.data;
          }
        });

        setEmployeeCounts(counts);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load positions. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPositions();
  }, []);

  const filteredPositions = useMemo(() => {
    return positions.filter((position) => {
      const searchMatch =
        (position.title || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (position.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && position.active) ||
        (statusFilter === "INACTIVE" && !position.active);

      return searchMatch && statusMatch;
    });
  }, [positions, search, statusFilter]);

  const stats = {
    total: positions.length,
    active: positions.filter((item) => item.active).length,
    inactive: positions.filter((item) => !item.active).length,
    employees: Object.values(employeeCounts).reduce(
      (total, count) => total + Number(count || 0),
      0
    ),
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this position?")) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/positions/${id}`);

      setPositions((current) =>
        current.filter((position) => position.id !== id)
      );

      setEmployeeCounts((current) => {
        const updated = { ...current };
        delete updated[id];
        return updated;
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to delete position. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="positions-page">
      <div className="positions-header">
        <div>
          <h1>Positions</h1>
          <p>Manage job positions across your organization.</p>
        </div>

        {canManage && (
          <button
            className="positions-primary-btn"
            onClick={() => navigate("/admin/positions/create")}
          >
            <Plus size={18} />
            Add Position
          </button>
        )}
      </div>

      <div className="positions-stats">
        <div className="position-stat-card">
          <div className="position-stat-icon blue">
            <Network size={21} />
          </div>
          <div>
            <span>Total Positions</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="position-stat-card">
          <div className="position-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Active Positions</span>
            <h3>{stats.active}</h3>
          </div>
        </div>

        <div className="position-stat-card">
          <div className="position-stat-icon orange">
            <XCircle size={21} />
          </div>
          <div>
            <span>Inactive Positions</span>
            <h3>{stats.inactive}</h3>
          </div>
        </div>

        <div className="position-stat-card">
          <div className="position-stat-icon purple">
            <Users size={21} />
          </div>
          <div>
            <span>Assigned Employees</span>
            <h3>{stats.employees}</h3>
          </div>
        </div>
      </div>

      <div className="positions-table-card">
        <div className="positions-table-header">
          <div>
            <h2>Position List</h2>
            <p>View and manage all company positions.</p>
          </div>

          <div className="positions-filters">
            <div className="positions-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search positions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>

        {error && (
          <p className="position-form-error">{error}</p>
        )}

        <div className="positions-table-wrapper">
          <table className="positions-table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Description</th>
                <th>Employees</th>
                <th>Status</th>
                {(canManage || canDelete) && <th>Actions</th>}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={canManage || canDelete ? 5 : 4}
                    className="positions-empty"
                  >
                    Loading positions...
                  </td>
                </tr>
              ) : filteredPositions.length === 0 ? (
                <tr>
                  <td
                    colSpan={canManage || canDelete ? 5 : 4}
                    className="positions-empty"
                  >
                    No positions found.
                  </td>
                </tr>
              ) : (
                filteredPositions.map((position) => (
                  <tr key={position.id}>
                    <td>
                      <div className="position-name-cell">
                        <div className="position-row-icon">
                          <Network size={17} />
                        </div>
                        <strong>{position.title}</strong>
                      </div>
                    </td>

                    <td className="position-description">
                      {position.description || "—"}
                    </td>

                    <td>
                      <span className="position-employee-count">
                        <Users size={15} />
                        {employeeCounts[position.id] ?? "—"}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`position-status ${
                          position.active ? "active" : "inactive"
                        }`}
                      >
                        {position.active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {(canManage || canDelete) && (
                      <td>
                        <div className="position-actions">
                          <button
                            className="position-icon-btn"
                            title="View Details"
                            onClick={() =>
                              navigate(`/admin/positions/${position.id}`)
                            }
                          >
                            <Eye size={16} />
                          </button>

                          {canManage && (
                            <button
                              className="position-icon-btn edit"
                              title="Edit"
                              onClick={() =>
                                navigate(
                                  `/admin/positions/${position.id}/edit`
                                )
                              }
                            >
                              <Pencil size={16} />
                            </button>
                          )}

                          {canDelete && (
                            <button
                              className="position-icon-btn delete"
                              title="Delete"
                              disabled={deletingId === position.id}
                              onClick={() => handleDelete(position.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="positions-table-footer">
          Showing {loading ? 0 : filteredPositions.length} of{" "}
          {positions.length} positions
        </div>
      </div>
    </div>
  );
}

export default Positions;
