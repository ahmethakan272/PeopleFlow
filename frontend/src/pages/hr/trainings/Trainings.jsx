
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Trainings.css";

const statusLabels = {
  PLANNED: "Planned",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const formatTrainingDate = (date) => {
  if (!date) return "-";
  return new Date(`${date}T00:00:00`).toLocaleDateString();
};

function Trainings() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");
  const isEmployee =
    roles.includes("EMPLOYEE") &&
    !canManage &&
    !roles.includes("MANAGER");

  const [trainings, setTrainings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [providerFilter, setProviderFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrainings = async () => {
      try {
        setLoading(true);
        setError("");

        let response;

        if (isEmployee) {
          const employeeResponse = await api.get("/employees/me");
          const employeeId = employeeResponse.data.id;

          response = await api.get(
            `/trainings/employee/${employeeId}`
          );
        } else {
          response = await api.get("/trainings");
        }

        setTrainings(response.data);
      } catch (err) {
        console.error("Trainings could not be loaded:", err);
        setError(
          err.response?.data?.message ||
            "Trainings could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTrainings();
  }, [isEmployee]);

  const providers = useMemo(
    () => [
      ...new Set(
        trainings
          .map((training) => training.provider)
          .filter(Boolean)
      ),
    ],
    [trainings]
  );

  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      const searchText = [
        training.title,
        training.provider,
        training.instructor,
        training.employeeName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || training.status === statusFilter;

      const matchesProvider =
        providerFilter === "ALL" || training.provider === providerFilter;

      return matchesSearch && matchesStatus && matchesProvider;
    });
  }, [trainings, search, statusFilter, providerFilter]);

  const stats = [
    {
      label: "Total Trainings",
      value: trainings.length,
      icon: GraduationCap,
      color: "blue",
    },
    {
      label: "Completed",
      value: trainings.filter(
        (item) => item.status === "COMPLETED"
      ).length,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "In Progress",
      value: trainings.filter(
        (item) => item.status === "IN_PROGRESS"
      ).length,
      icon: Clock,
      color: "purple",
    },
    {
      label: "Planned",
      value: trainings.filter(
        (item) => item.status === "PLANNED"
      ).length,
      icon: CalendarDays,
      color: "orange",
    },
  ];

  const handleDelete = async (id) => {
    if (!isAdmin) return;

    if (!window.confirm("Are you sure you want to delete this training?")) {
      return;
    }

    try {
      await api.delete(`/trainings/${id}`);

      setTrainings((previous) =>
        previous.filter((training) => training.id !== id)
      );
    } catch (err) {
      console.error("Training deletion failed:", err);
      alert(
        err.response?.data?.message ||
          "Training could not be deleted."
      );
    }
  };

  return (
    <div className="trainings-page">
      <div className="trainings-header">
        <div>
          <h1>{isEmployee ? "My Trainings" : "Training Management"}</h1>
          <p>
            {isEmployee
              ? "View your assigned training programs and progress."
              : "Manage employee training programs and schedules."}
          </p>
        </div>

        {canManage && (
          <button
            className="trainings-primary-btn"
            onClick={() => navigate("/hr/trainings/create")}
          >
            <Plus size={18} />
            Add Training
          </button>
        )}
      </div>

      <div className="trainings-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="trainings-stat-card" key={stat.label}>
              <div className={`trainings-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div>
                <span>{stat.label}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="trainings-toolbar">
        <div className="trainings-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trainings..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="PLANNED">Planned</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        <select
          value={providerFilter}
          onChange={(e) => setProviderFilter(e.target.value)}
        >
          <option value="ALL">All Providers</option>
          {providers.map((provider) => (
            <option value={provider} key={provider}>
              {provider}
            </option>
          ))}
        </select>
      </div>

      <div className="trainings-table-card">
        <div className="trainings-table-heading">
          <div>
            <h3>{isEmployee ? "Assigned Trainings" : "Training Programs"}</h3>
            <span>{filteredTrainings.length} trainings found</span>
          </div>
        </div>

        <div className="trainings-table-wrapper">
          <table className="trainings-table">
            <thead>
              <tr>
                <th>Training</th>
                {!isEmployee && <th>Employee</th>}
                <th>Provider</th>
                <th>Instructor</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="trainings-empty">
                    Loading trainings...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={8} className="trainings-empty">
                    {error}
                  </td>
                </tr>
              ) : (
                <>
                  {filteredTrainings.map((training) => (
                    <tr key={training.id}>
                      <td>
                        <div className="training-title-cell">
                          <div className="training-row-icon">
                            <GraduationCap size={19} />
                          </div>
                          <strong>{training.title}</strong>
                        </div>
                      </td>

                      {!isEmployee && (
                        <td>
                          {training.employeeName ||
                            (training.employeeId
                              ? `Employee #${training.employeeId}`
                              : "-")}
                        </td>
                      )}

                      <td>{training.provider || "-"}</td>
                      <td>{training.instructor || "-"}</td>
                      <td>{formatTrainingDate(training.startDate)}</td>
                      <td>{formatTrainingDate(training.endDate)}</td>

                      <td>
                        <span
                          className={`training-status ${(training.status || "").toLowerCase()}`}
                        >
                          {statusLabels[training.status] || training.status}
                        </span>
                      </td>

                      <td>
                        <div className="training-actions">
                          <button
                            title="View details"
                            onClick={() =>
                              navigate(`/hr/trainings/${training.id}`)
                            }
                          >
                            <Eye size={17} />
                          </button>

                          {canManage && (
                            <button
                              title="Edit training"
                              onClick={() =>
                                navigate(`/hr/trainings/${training.id}/edit`)
                              }
                            >
                              <Pencil size={17} />
                            </button>
                          )}

                          {isAdmin && (
                            <button
                              className="delete"
                              title="Delete training"
                              onClick={() => handleDelete(training.id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredTrainings.length === 0 && (
                    <tr>
                      <td
                        colSpan={isEmployee ? 7 : 8}
                        className="trainings-empty"
                      >
                        No trainings found.
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Trainings;
