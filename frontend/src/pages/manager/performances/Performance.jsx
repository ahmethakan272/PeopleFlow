import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Performance.css";

function Performance() {
  const navigate = useNavigate();

  const [evaluations, setEvaluations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [periodFilter, setPeriodFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvaluations = async () => {
      try {
        setLoading(true);
        setError("");

        // Manager profilini al
        const profileResponse = await api.get("/employees/me");
        const manager = profileResponse.data;

        if (!manager?.departmentId) {
          setEvaluations([]);
          setError("Your department information could not be found.");
          return;
        }

        // Manager'ın departmanındaki çalışanları al
        const employeesResponse = await api.get(
          `/employees/department/${manager.departmentId}`
        );

        const employees = Array.isArray(employeesResponse.data)
          ? employeesResponse.data
          : [];

        if (employees.length === 0) {
          setEvaluations([]);
          return;
        }

        // Departmandaki çalışanların performans değerlendirmelerini al
        const results = await Promise.allSettled(
          employees.map((employee) =>
            api.get(`/performance-evaluations/employee/${employee.id}`)
          )
        );

        const allEvaluations = results.flatMap((result) => {
          if (result.status !== "fulfilled") {
            return [];
          }

          return Array.isArray(result.value.data)
            ? result.value.data
            : [];
        });

        // Tekrarlanan değerlendirmeleri temizle
        const uniqueEvaluations = Array.from(
          new Map(
            allEvaluations.map((evaluation) => [
              evaluation.id,
              evaluation,
            ])
          ).values()
        );

        uniqueEvaluations.sort((a, b) => {
          return (
            new Date(b.evaluationDate || b.createdAt) -
            new Date(a.evaluationDate || a.createdAt)
          );
        });

        setEvaluations(uniqueEvaluations);

        if (
          results.length > 0 &&
          results.every((result) => result.status === "rejected")
        ) {
          setError("Could not load performance evaluations.");
        }
      } catch (err) {
        console.error("Failed to load performance evaluations:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load team performance evaluations."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluations();
  }, []);

  const periods = useMemo(() => {
    return [
      "All",
      ...new Set(
        evaluations
          .map((evaluation) => evaluation.evaluationPeriod)
          .filter(Boolean)
      ),
    ];
  }, [evaluations]);

  const filteredEvaluations = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return evaluations.filter((evaluation) => {
      const employeeName = evaluation.employeeName || "";
      const employeeNumber = evaluation.employeeNumber || "";
      const evaluatorName = evaluation.evaluatorName || "";
      const employeeId = String(evaluation.employeeId || "");
      const evaluationId = String(evaluation.id || "");

      const matchesSearch =
        employeeName.toLowerCase().includes(search) ||
        employeeNumber.toLowerCase().includes(search) ||
        evaluatorName.toLowerCase().includes(search) ||
        employeeId.includes(search) ||
        evaluationId.includes(search);

      const matchesPeriod =
        periodFilter === "All" ||
        evaluation.evaluationPeriod === periodFilter;

      return matchesSearch && matchesPeriod;
    });
  }, [evaluations, searchTerm, periodFilter]);

  const averageScore = useMemo(() => {
    const scores = filteredEvaluations
      .map((evaluation) => Number(evaluation.averageScore))
      .filter(Number.isFinite);

    if (scores.length === 0) {
      return "—";
    }

    const average =
      scores.reduce((total, score) => total + score, 0) / scores.length;

    return average.toFixed(2);
  }, [filteredEvaluations]);

  const evaluatedEmployees = useMemo(() => {
    return new Set(
      filteredEvaluations.map((evaluation) => evaluation.employeeId)
    ).size;
  }, [filteredEvaluations]);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");
  };

  const formatPeriod = (period) => {
    if (!period) return "-";

    return period
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (loading) {
    return (
      <div className="manager-performance-page">
        <p>Loading performance evaluations...</p>
      </div>
    );
  }

  return (
    <div className="manager-performance-page">
      <div className="performance-header">
        <div>
          <h1>Performance Evaluations</h1>
          <p>Review and manage your team's performance evaluations.</p>
        </div>

        <button
          className="performance-create-button"
          onClick={() => navigate("/manager/performances/create")}
        >
          + New Evaluation
        </button>
      </div>

      {error && (
        <div className="dashboard-error" role="alert">
          {error}
        </div>
      )}

      <div className="performance-stats">
        <div className="performance-stat-card">
          <span>Total Evaluations</span>
          <strong>{evaluations.length}</strong>
        </div>

        <div className="performance-stat-card">
          <span>Evaluated Employees</span>
          <strong>{evaluatedEmployees}</strong>
        </div>

        <div className="performance-stat-card">
          <span>Average Score</span>
          <strong>
            {averageScore}{averageScore !== "—" ? " / 10" : ""}
          </strong>
        </div>

        <div className="performance-stat-card">
          <span>Filtered Results</span>
          <strong>{filteredEvaluations.length}</strong>
        </div>
      </div>

      <div className="performance-filters">
        <input
          type="text"
          placeholder="Search employee or evaluator..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={periodFilter}
          onChange={(event) => setPeriodFilter(event.target.value)}
        >
          {periods.map((period) => (
            <option key={period} value={period}>
              {period === "All" ? "All Periods" : formatPeriod(period)}
            </option>
          ))}
        </select>
      </div>

      <div className="performance-table-container">
        <table className="performance-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee Number</th>
              <th>Period</th>
              <th>Evaluation Date</th>
              <th>Average Score</th>
              <th>Evaluator</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredEvaluations.length > 0 ? (
              filteredEvaluations.map((evaluation) => (
                <tr key={evaluation.id}>
                  <td>
                    <strong>{evaluation.employeeName || "-"}</strong>
                    <small>ID: {evaluation.employeeId || "-"}</small>
                  </td>

                  <td>{evaluation.employeeNumber || "-"}</td>

                  <td>{formatPeriod(evaluation.evaluationPeriod)}</td>

                  <td>{formatDate(evaluation.evaluationDate)}</td>

                  <td>
                    {evaluation.averageScore != null
                      ? `${Number(evaluation.averageScore).toFixed(2)} / 10`
                      : "-"}
                  </td>

                  <td>{evaluation.evaluatorName || "-"}</td>

                  <td>
                    <button
                      className="performance-view-button"
                      onClick={() =>
                        navigate(`/manager/performances/${evaluation.id}`)
                      }
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="performance-empty">
                  No evaluations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Performance;
