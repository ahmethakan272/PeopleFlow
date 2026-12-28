import { useNavigate, useParams } from "react-router-dom";
import { getAssetById } from "./assetData";
import "./AssetDetails.css";

function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const asset = getAssetById(id);

  if (!asset) {
    return (
      <div className="asset-details-page">
        <h2>Asset Not Found</h2>
        <button onClick={() => navigate("/manager/assets")}>
          Back to Assets
        </button>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch (status) {
      case "Assigned":
        return "asset-detail-assigned";
      case "Available":
        return "asset-detail-available";
      case "Maintenance":
        return "asset-detail-maintenance";
      default:
        return "";
    }
  };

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
            <h2>{asset.name}</h2>
            <span>{asset.id}</span>
          </div>

          <span
            className={`asset-detail-status ${getStatusClass(asset.status)}`}
          >
            {asset.status}
          </span>
        </div>

        <div className="asset-details-grid">
          <div className="asset-detail-item">
            <span>Category</span>
            <strong>{asset.category}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Brand</span>
            <strong>{asset.brand}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Model</span>
            <strong>{asset.model}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Serial Number</span>
            <strong>{asset.serialNumber}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Condition</span>
            <strong>{asset.condition}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assigned To</span>
            <strong>{asset.assignedTo || "Not Assigned"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Employee ID</span>
            <strong>{asset.employeeId || "N/A"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Department</span>
            <strong>{asset.department}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assigned By</span>
            <strong>{asset.assignedBy || "N/A"}</strong>
          </div>

          <div className="asset-detail-item">
            <span>Assigned Date</span>
            <strong>{asset.assignedDate || "Not Assigned"}</strong>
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