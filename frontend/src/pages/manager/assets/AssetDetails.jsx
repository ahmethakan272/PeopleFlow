import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./AssetDetails.css";

function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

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
        setError("Asset details could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchAsset();
  }, [id]);

  const getStatusClass = (status) => {
    switch (status) {
      case "ASSIGNED":
        return "asset-detail-assigned";
      case "AVAILABLE":
        return "asset-detail-available";
      case "RETURNED":
        return "asset-detail-returned";
      case "DAMAGED":
        return "asset-detail-damaged";
      case "LOST":
        return "asset-detail-lost";
      default:
        return "";
    }
  };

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
        <h2>Asset Not Found</h2>
        <p>{error || "The requested asset could not be found."}</p>
        <button onClick={() => navigate("/manager/assets")}>
          Back to Assets
        </button>
      </div>
    );
  }

  return (
    <div className="asset-details-page">
      <div className="asset-details-header">
        <div>
          <h1>Asset Details</h1>
          <p>View company asset information and assignment details.</p>
        </div>

        <button
          className="asset-back-btn"
          onClick={() => navigate("/manager/assets")}
        >
          Back to Assets
        </button>
      </div>

      <div className="asset-details-card">
        <div className="asset-details-title">
          <div>
            <h2>{asset.assetName || "-"}</h2>
            <span>#{asset.id}</span>
          </div>

          <span
            className={`asset-detail-status ${getStatusClass(asset.status)}`}
          >
            {asset.status?.replaceAll("_", " ") || "-"}
          </span>
        </div>

        <div className="asset-details-grid">
          <div className="asset-detail-item">
            <span>Asset Type</span>
            <strong>{asset.assetType?.replaceAll("_", " ") || "-"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Brand</span>
            <strong>{asset.brand || "-"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Model</span>
            <strong>{asset.model || "-"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Serial Number</span>
            <strong>{asset.serialNumber || "-"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Purchase Date</span>
            <strong>{asset.purchaseDate || "-"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assigned To</span>
            <strong>{asset.employeeName || "Not Assigned"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Employee ID</span>
            <strong>{asset.employeeId ?? "N/A"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assigned By</span>
            <strong>{asset.assignedByName || "N/A"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assigned By ID</span>
            <strong>{asset.assignedById ?? "N/A"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assignment Date</span>
            <strong>{asset.assignmentDate || "Not Assigned"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Return Date</span>
            <strong>{asset.returnDate || "Not Returned"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Created At</span>
            <strong>{asset.createdAt || "-"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Last Updated</span>
            <strong>{asset.updatedAt || "-"}</strong>
          </div>
        </div>

        <div className="asset-description">
          <h3>Description</h3>
          <p>{asset.description || "No description available."}</p>
        </div>
      </div>
    </div>
  );
}

export default AssetDetails;
