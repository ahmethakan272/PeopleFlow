import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  UserRound,
} from "lucide-react";

import api from "../../../api/axios";
import "./Departments.css";

function Departments() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/departments");
      setDepartments(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Departments could not be loaded. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredDepartments = useMemo(() => {
    return departments.filter((department) =>
      `${department.name || ""} ${department.managerName || ""} ${
        department.description || ""
      }`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [departments, search]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/departments/${id}`);

      setDepartments((prev) =>
        prev.filter((department) => department.id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Department could not be deleted. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="departments-page">
      <div className="departments-header">
        <div>
          <h1>Departments</h1>
          <p>Organize your company structure and manage departments.</p>
        </div>

        <button
          type="button"
          className="department-add-btn"
          onClick={() => navigate("/admin/departments/create")}
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      <div className="department-stats">
        <div className="department-stat-card">
          <div className="department-stat-icon blue">
            <Building2 size={21} />
          </div>
          <div>
            <span>Total Departments</span>
            <h2>{loading ? "..." : departments.length}</h2>
          </div>
        </div>
      </div>

      <div className="departments-content">
        <div className="departments-content-header">
          <div>
            <h2>All Departments</h2>
            <span>
              {loading
                ? "Loading departments..."
                : `${filteredDepartments.length} departments found`}
            </span>
          </div>

          <div className="department-search">
            <Search size={18} />
            <input
              placeholder="Search departments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <p className="department-form-error">{error}</p>
        )}

        <div className="department-grid">
          {loading ? (
            <div className="department-empty">
              Loading departments...
            </div>
          ) : filteredDepartments.length > 0 ? (
            filteredDepartments.map((department) => (
              <div className="department-card" key={department.id}>
                <div className="department-card-top">
                  <div className="department-icon blue">
                    <Building2 size={22} />
                  </div>

                  <div className="department-card-actions">
                    <button
                      type="button"
                      title="View department"
                      onClick={() =>
                        navigate(`/admin/departments/${department.id}`)
                      }
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      type="button"
                      title="Edit department"
                      onClick={() =>
                        navigate(
                          `/admin/departments/${department.id}/edit`
                        )
                      }
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      title="Delete department"
                      disabled={deletingId === department.id}
                      onClick={() => handleDelete(department.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h3>{department.name}</h3>

                <p className="department-description">
                  {department.description || "No description provided."}
                </p>

                <div className="department-card-divider" />

                <div className="department-manager">
                  <div className="department-manager-avatar">
                    {department.managerName ? (
                      getInitials(department.managerName)
                    ) : (
                      <UserRound size={17} />
                    )}
                  </div>

                  <div>
                    <span>Department Manager</span>
                    <strong>
                      {department.managerName || "Not assigned"}
                    </strong>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="department-empty">
              <Building2 size={32} />
              <strong>No departments found</strong>
              <span>Try another search term.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Departments;
