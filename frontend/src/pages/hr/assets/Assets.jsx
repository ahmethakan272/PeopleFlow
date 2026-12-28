import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Eye, Edit, Trash2, Laptop } from "lucide-react";
import { getAssets, deleteAsset, formatAssetCurrency } from "./assetsData";
import "./Assets.css";

function Assets() {
  const navigate = useNavigate();
  const [assets, setAssets] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadAssets = () => {
    setAssets(getAssets());
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        asset.assetName?.toLowerCase().includes(searchText) ||
        asset.serialNumber?.toLowerCase().includes(searchText) ||
        asset.category?.toLowerCase().includes(searchText) ||
        asset.assignedTo?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || asset.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [assets, search, statusFilter]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this asset?")) {
      deleteAsset(id);
      loadAssets();
    }
  };

  const totalValue = assets.reduce(
    (sum, asset) => sum + Number(asset.purchasePrice || 0),
    0
  );

  const assignedCount = assets.filter(
    (asset) => asset.status === "Assigned"
  ).length;

  const availableCount = assets.filter(
    (asset) => asset.status === "Available"
  ).length;

  return (
    <div className="hr-assets-page">
      <div className="hr-assets-header">
        <div>
          <h1>Asset Management</h1>
          <p>Manage company assets and employee assignments.</p>
        </div>

        <button
          className="hr-assets-add-btn"
          onClick={() => navigate("/hr/assets/create")}
        >
          <Plus size={18} />
          Add Asset
        </button>
      </div>

      <div className="hr-assets-stats">
        <div className="hr-assets-stat-card">
          <span>Total Assets</span>
          <strong>{assets.length}</strong>
        </div>

        <div className="hr-assets-stat-card">
          <span>Assigned Assets</span>
          <strong>{assignedCount}</strong>
        </div>

        <div className="hr-assets-stat-card">
          <span>Available Assets</span>
          <strong>{availableCount}</strong>
        </div>

        <div className="hr-assets-stat-card">
          <span>Total Asset Value</span>
          <strong>{formatAssetCurrency(totalValue)}</strong>
        </div>
      </div>

      <div className="hr-assets-content">
        <div className="hr-assets-toolbar">
          <div className="hr-assets-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Assigned">Assigned</option>
            <option value="Available">Available</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Retired">Retired</option>
          </select>
        </div>

        <div className="hr-assets-table-wrapper">
          <table className="hr-assets-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Serial Number</th>
                <th>Category</th>
                <th>Assigned To</th>
                <th>Purchase Value</th>
                <th>Condition</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                  <tr key={asset.id}>
                    <td>
                      <div className="hr-asset-name">
                        <div className="hr-asset-icon">
                          <Laptop size={18} />
                        </div>
                        <div>
                          <strong>{asset.assetName}</strong>
                          <small>{asset.brand}</small>
                        </div>
                      </div>
                    </td>

                    <td>{asset.serialNumber}</td>
                    <td>{asset.category}</td>
                    <td>{asset.assignedTo || "Unassigned"}</td>
                    <td>{formatAssetCurrency(asset.purchasePrice)}</td>
                    <td>{asset.condition}</td>

                    <td>
                      <span
                        className={`hr-asset-status ${asset.status
                          ?.toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {asset.status}
                      </span>
                    </td>

                    <td>
                      <div className="hr-assets-actions">
                        <button
                          title="View"
                          onClick={() =>
                            navigate(`/hr/assets/${asset.id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() =>
                            navigate(`/hr/assets/${asset.id}/edit`)
                          }
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          title="Delete"
                          className="delete"
                          onClick={() => handleDelete(asset.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="hr-assets-empty">
                    No assets found.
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

export default Assets;