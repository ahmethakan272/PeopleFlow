import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAssets, getAssetStats } from "./assetData";
import "./Assets.css";

function Assets() {
  const navigate = useNavigate();

  const [assets] = useState(() => getAssets());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const stats = useMemo(() => getAssetStats(), []);

  const filteredAssets = assets.filter((asset) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      asset.id.toLowerCase().includes(search) ||
      asset.name.toLowerCase().includes(search) ||
      asset.serialNumber.toLowerCase().includes(search) ||
      (asset.assignedTo || "").toLowerCase().includes(search) ||
      asset.department.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || asset.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || asset.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categories = [...new Set(assets.map((asset) => asset.category))];

  const getStatusClass = (status) => {
    switch (status) {
      case "Assigned":
        return "asset-status-assigned";
      case "Available":
        return "asset-status-available";
      case "Maintenance":
        return "asset-status-maintenance";
      default:
        return "";
    }
  };

  return (
    <div className="assets-page">
      <div className="assets-header">
        <div>
          <h1>Assets</h1>
          <p>View company assets and employee assignments.</p>
        </div>
      </div>

      <div className="assets-stats">
        <div className="asset-stat-card">
          <span>Total Assets</span>
          <h2>{stats.total}</h2>
        </div>

        <div className="asset-stat-card">
          <span>Assigned</span>
          <h2>{stats.assigned}</h2>
        </div>

        <div className="asset-stat-card">
          <span>Available</span>
          <h2>{stats.available}</h2>
        </div>

        <div className="asset-stat-card">
          <span>Maintenance</span>
          <h2>{stats.maintenance}</h2>
        </div>
      </div>

      <div className="assets-filters">
        <input
          type="text"
          placeholder="Search asset, serial number or employee..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Assigned">Assigned</option>
          <option value="Available">Available</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="assets-table-container">
        <table className="assets-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Category</th>
              <th>Serial Number</th>
              <th>Assigned To</th>
              <th>Department</th>
              <th>Condition</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredAssets.length > 0 ? (
              filteredAssets.map((asset) => (
                <tr key={asset.id}>
                  <td>
                    <strong>{asset.name}</strong>
                    <small>{asset.id}</small>
                  </td>
                  <td>{asset.category}</td>
                  <td>{asset.serialNumber}</td>
                  <td>{asset.assignedTo || "Not Assigned"}</td>
                  <td>{asset.department}</td>
                  <td>{asset.condition}</td>
                  <td>
                    <span className={`asset-status ${getStatusClass(asset.status)}`}>
                      {asset.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="asset-view-btn"
                      onClick={() => navigate(`/manager/assets/${asset.id}`)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="asset-empty">
                  No assets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Assets;