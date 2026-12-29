import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./Assets.css";

function Assets() {
  const navigate = useNavigate();

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setLoading(true);
        setError("");

        // Manager profilini getir
        const managerResponse = await api.get("/employees/me");
        const manager = managerResponse.data;

        if (!manager?.departmentId) {
          throw new Error("Manager department information not found.");
        }

        // Manager'ın departmanındaki çalışanları getir
        const employeesResponse = await api.get(
          `/employees/department/${manager.departmentId}`
        );

        const employees = Array.isArray(employeesResponse.data)
          ? employeesResponse.data
          : [];

        const employeeIds = new Set(
          employees.map((employee) => employee.id)
        );

        // Assets listesini getir
        const assetsResponse = await api.get("/assets");

        const allAssets = Array.isArray(assetsResponse.data)
          ? assetsResponse.data
          : [];

        // Yalnızca Manager'ın departmanındaki çalışanlara ait assets
        const departmentAssets = allAssets.filter((asset) =>
          employeeIds.has(asset.employeeId)
        );

        setAssets(departmentAssets);
      } catch (err) {
        console.error("Assets could not be loaded:", err);
        setError("Assets could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const stats = useMemo(
    () => ({
      total: assets.length,
      assigned: assets.filter((asset) => asset.status === "ASSIGNED").length,
      available: assets.filter((asset) => asset.status === "AVAILABLE").length,
      other: assets.filter(
        (asset) => !["ASSIGNED", "AVAILABLE"].includes(asset.status)
      ).length,
    }),
    [assets]
  );

  const categories = useMemo(
    () => [...new Set(assets.map((asset) => asset.assetType).filter(Boolean))],
    [assets]
  );

  const filteredAssets = assets.filter((asset) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch = [
      asset.id,
      asset.assetName,
      asset.assetType,
      asset.serialNumber,
      asset.brand,
      asset.model,
      asset.employeeName,
    ].some((value) => String(value ?? "").toLowerCase().includes(search));

    const matchesStatus =
      statusFilter === "All" || asset.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || asset.assetType === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case "ASSIGNED":
        return "asset-status-assigned";
      case "AVAILABLE":
        return "asset-status-available";
      case "RETURNED":
        return "asset-status-returned";
      case "DAMAGED":
        return "asset-status-damaged";
      case "LOST":
        return "asset-status-lost";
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
          <span>Other Statuses</span>
          <h2>{stats.other}</h2>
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
          <option value="AVAILABLE">Available</option>
          <option value="ASSIGNED">Assigned</option>
          <option value="RETURNED">Returned</option>
          <option value="DAMAGED">Damaged</option>
          <option value="LOST">Lost</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Types</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading assets...</p>
      ) : error ? (
        <p className="asset-empty">{error}</p>
      ) : (
        <div className="assets-table-container">
          <table className="assets-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Type</th>
                <th>Serial Number</th>
                <th>Brand / Model</th>
                <th>Assigned To</th>
                <th>Purchase Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                  <tr key={asset.id}>
                    <td>
                      <strong>{asset.assetName || "-"}</strong>
                      <small>#{asset.id}</small>
                    </td>
                    <td>{asset.assetType?.replaceAll("_", " ") || "-"}</td>
                    <td>{asset.serialNumber || "-"}</td>
                    <td>
                      {[asset.brand, asset.model].filter(Boolean).join(" ") || "-"}
                    </td>
                    <td>{asset.employeeName || "Not Assigned"}</td>
                    <td>{asset.purchaseDate || "-"}</td>
                    <td>
                      <span
                        className={`asset-status ${getStatusClass(asset.status)}`}
                      >
                        {asset.status?.replaceAll("_", " ") || "-"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="asset-view-btn"
                        onClick={() =>
                          navigate(`/manager/assets/${asset.id}`)
                        }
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
      )}
    </div>
  );
}

export default Assets;
