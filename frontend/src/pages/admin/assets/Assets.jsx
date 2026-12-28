import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Laptop,
  Monitor,
  Smartphone,
  Package,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./Assets.css";

const getAssetStatusLabel = (status) => {
  const labels = {
    AVAILABLE: "Available",
    ASSIGNED: "Assigned",
    RETURNED: "Returned",
    DAMAGED: "Damaged",
    LOST: "Lost",
  };

  return labels[status] || status || "-";
};

const getAssetTypeLabel = (type) => {
  const labels = {
    LAPTOP: "Laptop",
    PHONE: "Phone",
    MONITOR: "Monitor",
    VEHICLE: "Vehicle",
    ACCESS_CARD: "Access Card",
    OTHER: "Other",
  };

  return labels[type] || type || "-";
};

function Assets() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const isAdmin = roles.includes("ADMIN");
  const canManage = isAdmin || roles.includes("HR");

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const fetchAssets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/assets");
      setAssets(response.data);
    } catch (err) {
      console.error("Assets could not be loaded:", err);
      setError("Assets could not be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const searchMatch = [
        asset.assetName,
        asset.serialNumber,
        asset.brand,
        asset.model,
        asset.employeeName,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "ALL" || asset.status === statusFilter;

      const categoryMatch =
        categoryFilter === "ALL" || asset.assetType === categoryFilter;

      return searchMatch && statusMatch && categoryMatch;
    });
  }, [assets, search, statusFilter, categoryFilter]);

  const stats = [
    {
      label: "Total Assets",
      value: assets.length,
      icon: Package,
      color: "blue",
    },
    {
      label: "Assigned",
      value: assets.filter((asset) => asset.status === "ASSIGNED").length,
      icon: Laptop,
      color: "purple",
    },
    {
      label: "Available",
      value: assets.filter((asset) => asset.status === "AVAILABLE").length,
      icon: Monitor,
      color: "green",
    },
    {
      label: "Damaged / Lost",
      value: assets.filter(
        (asset) => asset.status === "DAMAGED" || asset.status === "LOST"
      ).length,
      icon: Smartphone,
      color: "orange",
    },
  ];

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this asset?")) {
      return;
    }

    try {
      await api.delete(`/assets/${id}`);
      setAssets((prevAssets) =>
        prevAssets.filter((asset) => asset.id !== id)
      );
    } catch (err) {
      console.error("Asset could not be deleted:", err);
      alert("Asset could not be deleted. Please try again.");
    }
  };

  return (
    <div className="assets-page">
      <div className="assets-header">
        <div>
          <h1>Asset Management</h1>
          <p>Track and manage company equipment and assets.</p>
        </div>

        {canManage && (
          <button
            className="assets-primary-btn"
            onClick={() => navigate("/admin/assets/create")}
          >
            <Plus size={18} />
            Add Asset
          </button>
        )}
      </div>

      <div className="assets-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="assets-stat-card" key={stat.label}>
              <div className={`assets-stat-icon ${stat.color}`}>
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

      <div className="assets-toolbar">
        <div className="assets-search">
          <Search size={18} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets, serial numbers..."
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="ALL">All Categories</option>
          <option value="LAPTOP">Laptop</option>
          <option value="PHONE">Phone</option>
          <option value="MONITOR">Monitor</option>
          <option value="VEHICLE">Vehicle</option>
          <option value="ACCESS_CARD">Access Card</option>
          <option value="OTHER">Other</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="AVAILABLE">Available</option>
          <option value="ASSIGNED">Assigned</option>
          <option value="RETURNED">Returned</option>
          <option value="DAMAGED">Damaged</option>
          <option value="LOST">Lost</option>
        </select>
      </div>

      <div className="assets-table-card">
        <div className="assets-table-heading">
          <div>
            <h3>Company Assets</h3>
            <span>{filteredAssets.length} assets found</span>
          </div>
        </div>

        <div className="assets-table-wrapper">
          <table className="assets-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Serial Number</th>
                <th>Assigned To</th>
                <th>Purchase Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="assets-empty">
                    Loading assets...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="6" className="assets-empty">
                    {error}
                    <button onClick={fetchAssets}>Retry</button>
                  </td>
                </tr>
              ) : (
                <>
                  {filteredAssets.map((asset) => (
                    <tr key={asset.id}>
                      <td>
                        <div className="assets-name-cell">
                          <div className="assets-item-icon">
                            <Package size={19} />
                          </div>

                          <div>
                            <strong>{asset.assetName}</strong>
                            <span>
                              {getAssetTypeLabel(asset.assetType)} ·{" "}
                              {asset.brand || "-"} · {asset.model || "-"}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>{asset.serialNumber || "-"}</td>
                      <td>{asset.employeeName || "-"}</td>
                      <td>{asset.purchaseDate || "-"}</td>

                      <td>
                        <span
                          className={`assets-status ${(asset.status || "").toLowerCase()}`}
                        >
                          {getAssetStatusLabel(asset.status)}
                        </span>
                      </td>

                      <td>
                        <div className="assets-actions">
                          <button
                            className="assets-action-btn"
                            title="View details"
                            onClick={() =>
                              navigate(`/admin/assets/${asset.id}`)
                            }
                          >
                            <Eye size={17} />
                          </button>

                          {canManage && (
                            <button
                              className="assets-action-btn"
                              title="Edit asset"
                              onClick={() =>
                                navigate(`/admin/assets/${asset.id}/edit`)
                              }
                            >
                              <Pencil size={17} />
                            </button>
                          )}

                          {isAdmin && (
                            <button
                              className="assets-action-btn delete"
                              title="Delete asset"
                              onClick={() => handleDelete(asset.id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredAssets.length === 0 && (
                    <tr>
                      <td colSpan="6" className="assets-empty">
                        No assets found.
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

export default Assets;
