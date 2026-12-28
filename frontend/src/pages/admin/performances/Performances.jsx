import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Star,
  ClipboardCheck,
  Users,
  TrendingUp,
  Eye,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Performances.css";

const periodLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  SEMI_ANNUALLY: "Semi-annually",
  ANNUALLY: "Annually",
};

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(`${date}T00:00:00`).toLocaleDateString();
};

function Performances() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const isHR = roles.includes("HR");
  const isManager = roles.includes("MANAGER");
  const isEmployee = roles.includes("EMPLOYEE");

  const canManage = isAdmin || isHR;
  const canCreate = canManage || isManager;

  const [evaluations, setEvaluations] = useState([]);
  const [search, setSearch] = useState("");
  const [periodFilter, setPeriodFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluations = async () => {
      try {
        setLoading(true);
        setError("");

        let response;

        if (canManage) {
          response = await api.get("/performance-evaluations");
        } else if (isEmployee) {
          response = await api.get("/performance-evaluations/my");
        } else if (isManager) {
          const employeeResponse = await api.get("/employees/me");
          const employeeId = employeeResponse.data.id;

          response = await api.get(
            `/performance-evaluations/evaluator/${employeeId}`
          );
        } else {
          setEvaluations([]);
          return;
        }

        setEvaluations(response.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Performance evaluations could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluations();
  }, [canManage, isEmployee, isManager]);

  const filteredEvaluations = useMemo(() => {
    return evaluations.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (item.employeeName || "").toLowerCase().includes(searchText) ||
        (item.evaluatorName || "").toLowerCase().includes(searchText) ||
        (item.employeeNumber || "").toLowerCase().includes(searchText) ||
        (item.evaluatorNumber || "").toLowerCase().includes(searchText);

      const matchesPeriod =
        periodFilter === "ALL" ||
        item.evaluationPeriod === periodFilter;

      return matchesSearch && matchesPeriod;
    });
  }, [evaluations, search, periodFilter]);

  const averageScore = evaluations.length
    ? (
        evaluations.reduce(
          (total, item) => total + Number(item.averageScore || 0),
          0
        ) / evaluations.length
      ).toFixed(1)
    : "0.0";

  const stats = {
    total: evaluations.length,
    average: averageScore,
    excellent: evaluations.filter(
      (item) => Number(item.averageScore) >= 8
    ).length,
    periods: new Set(
      evaluations.map((item) => item.evaluationPeriod)
    ).size,
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this performance evaluation?")) return;

    try {
      await api.delete(`/performance-evaluations/${id}`);

      setEvaluations((current) =>
        current.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Performance evaluation could not be deleted."
      );
    }
  };

  return (
    <div className="performances-page">
      <div className="performances-header">
        <div>
          <h1>Performance Evaluations</h1>
          <p>
            {isEmployee
              ? "Review your performance and feedback."
              : "Monitor employee performance and evaluations."}
          </p>
        </div>

        {canCreate && (
          <button
            className="performances-primary-btn"
            onClick={() => navigate("/admin/performances/create")}
          >
            <Plus size={18} />
            New Evaluation
          </button>
        )}
      </div>

      <div className="performances-stats">
        <div className="performances-stat-card">
          <div className="performances-stat-icon blue">
            <ClipboardCheck size={21} />
          </div>
          <div>
            <span>Total Evaluations</span>
            <h3>{stats.total}</h3>
          </div>
        </div>

        <div className="performances-stat-card">
          <div className="performances-stat-icon purple">
            <Star size={21} />
          </div>
          <div>
            <span>Average Score</span>
            <h3>{stats.average}/10</h3>
          </div>
        </div>

        <div className="performances-stat-card">
          <div className="performances-stat-icon green">
            <TrendingUp size={21} />
          </div>
          <div>
            <span>High Performers</span>
            <h3>{stats.excellent}</h3>
          </div>
        </div>

        <div className="performances-stat-card">
          <div className="performances-stat-icon orange">
            <Users size={21} />
          </div>
          <div>
            <span>Evaluation Periods</span>
            <h3>{stats.periods}</h3>
          </div>
        </div>
      </div>

      <div className="performances-table-card">
        <div className="performances-table-heading">
          <div>
            <h2>
              {isEmployee ? "My Evaluations" : "Evaluation Records"}
            </h2>
            <p>Performance history and employee feedback.</p>
          </div>

          <span className="performances-count">
            {filteredEvaluations.length} records
          </span>
        </div>

        <div className="performances-filters">
          <div className="performances-search">
            <Search size={18} />
            <input
              placeholder="Search employee or evaluator..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
          >
            <option value="ALL">All Periods</option>
            <option value="MONTHLY">Monthly</option>
            <option value="QUARTERLY">Quarterly</option>
            <option value="SEMI_ANNUALLY">Semi-annually</option>
            <option value="ANNUALLY">Annually</option>
          </select>
        </div>

        {error && (
          <p className="performances-error">{error}</p>
        )}

        <div className="performances-table-wrapper">
          <table className="performances-table">
            <thead>
              <tr>
                {!isEmployee && <th>Employee</th>}
                <th>Evaluator</th>
                <th>Period</th>
                <th>Evaluation Date</th>
                <th>Average Score</th>
                <th>Comment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={isEmployee ? 6 : 7}
                    className="performances-empty"
                  >
                    Loading evaluations...
                  </td>
                </tr>
              ) : filteredEvaluations.length > 0 ? (
                filteredEvaluations.map((item) => (
                  <tr key={item.id}>
                    {!isEmployee && (
                      <td>
                        <strong>{item.employeeName || "-"}</strong>
                        <br />
                        <small>{item.employeeNumber || ""}</small>
                      </td>
                    )}

                    <td>{item.evaluatorName || "-"}</td>

                    <td>
                      <span className="performances-period">
                        {periodLabels[item.evaluationPeriod] ||
                          item.evaluationPeriod}
                      </span>
                    </td>

                    <td>{formatDate(item.evaluationDate)}</td>

                    <td>
                      <span className="performances-score">
                        <Star size={14} fill="currentColor" />
                        {item.averageScore != null
                          ? Number(item.averageScore).toFixed(1)
                          : "-"}
                        /10
                      </span>
                    </td>

                    <td>
                      <span className="performances-feedback">
                        {item.comment || "No comment"}
                      </span>
                    </td>

                    <td>
                      <div className="performances-actions">
                        <button
                          className="performances-action-btn view"
                          title="View details"
                          onClick={() =>
                            navigate(`/admin/performances/${item.id}`)
                          }
                        >
                          <Eye size={16} />
                        </button>

                        {canManage && (
                          <>
                            <button
                              className="performances-action-btn edit"
                              title="Edit evaluation"
                              onClick={() =>
                                navigate(
                                  `/admin/performances/${item.id}/edit`
                                )
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            {isAdmin && (
                              <button
                                className="performances-action-btn delete"
                                title="Delete evaluation"
                                onClick={() => handleDelete(item.id)}
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={isEmployee ? 6 : 7}
                    className="performances-empty"
                  >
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
