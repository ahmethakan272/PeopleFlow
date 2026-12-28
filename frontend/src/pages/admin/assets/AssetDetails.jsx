import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { Pencil, ArrowLeft, Package } from "lucide-react";
import api from "../../../api/axios";
import "./AssetDetails.css";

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

function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles } = useAuth();

  const canManage = roles.includes("ADMIN") || roles.includes("HR");

  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/assets/${id}`);
        setAsset(response.data);
      } catch (err) {
        console.error("Asset details could not be loaded:", err);
        setError("Asset information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchAsset();
  }, [id]);

  if (loading) {
    return (
      <div className="asset-details-page">
        <p>Loading asset details...</p>
      </div>
    );
  }

  if (error || !asset) {
    return (
      <div className="asset-details-page">
        <h2>{error || "Asset not found"}</h2>
        <button
          className="asset-details-back-btn"
          onClick={() => navigate("/admin/assets")}
        >
          <ArrowLeft size={16} /> Back to Assets
        </button>
      </div>
    );
  }

  return (
    <div className="asset-details-page">
      <div className="asset-details-header">
        <div>
          <h1>Asset Details</h1>
          <p>View company equipment information.</p>
        </div>

        <div className="asset-details-header-actions">
          <button
            className="asset-details-back-btn"
            onClick={() => navigate("/admin/assets")}
          >
            <ArrowLeft size={16} /> Back
          </button>

          {canManage && (
            <button
              className="asset-details-edit-btn"
              onClick={() => navigate(`/admin/assets/${asset.id}/edit`)}
            >
              <Pencil size={16} /> Edit Asset
            </button>
          )}
        </div>
      </div>

      <div className="asset-details-card">
        <div className="asset-details-title">
          <div className="asset-details-icon">
            <Package size={25} />
          </div>
          <div>
            <h2>{asset.assetName}</h2>
            <span>{asset.serialNumber || "-"}</span>
          </div>
        </div>

        <div className="asset-details-grid">
          <div>
            <span>Category</span>
            <strong>{getAssetTypeLabel(asset.assetType)}</strong>
          </div>

          <div>
            <span>Serial Number</span>
            <strong>{asset.serialNumber || "-"}</strong>
          </div>

          <div>
            <span>Brand</span>
            <strong>{asset.brand || "-"}</strong>
          </div>

          <div>
            <span>Model</span>
            <strong>{asset.model || "-"}</strong>
          </div>

          <div>
            <span>Assigned To</span>
            <strong>{asset.employeeName || "-"}</strong>
          </div>

          <div>
            <span>Assigned By</span>
            <strong>{asset.assignedByName || "-"}</strong>
          </div>

          <div>
            <span>Purchase Date</span>
            <strong>{asset.purchaseDate || "-"}</strong>
          </div>

          <div>
            <span>Assignment Date</span>
            <strong>{asset.assignmentDate || "-"}</strong>
          </div>

          <div>
            <span>Return Date</span>
            <strong>{asset.returnDate || "-"}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong>
              <span
                className={`asset-details-status ${(asset.status || "").toLowerCase()}`}
              >
                {getAssetStatusLabel(asset.status)}
              </span>
            </strong>
          </div>

          <div>
            <span>Description</span>
            <strong>{asset.description || "-"}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssetDetails;
