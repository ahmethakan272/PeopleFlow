import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAssetById, formatAssetCurrency } from "./assetsData";
import "./AssetDetails.css";

function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);

  useEffect(() => {
    setAsset(getAssetById(id));
  }, [id]);

  if (!asset) {
    return (
      <div className="hr-asset-details-page">
        <h2>Asset not found.</h2>
        <button onClick={() => navigate("/hr/assets")}>
          Back to Assets
        </button>
      </div>
    );
  }

  return (
    <div className="hr-asset-details-page">
      <div className="hr-asset-details-header">
        <div>
          <h1>Asset Details</h1>
          <p>Asset ID: {asset.id}</p>
        </div>

        <div className="hr-asset-details-actions">
          <button
            className="hr-asset-details-back"
            onClick={() => navigate("/hr/assets")}
          >
            Back
          </button>

          <button
            className="hr-asset-details-edit"
            onClick={() => navigate(`/hr/assets/${asset.id}/edit`)}
          >
            Edit Asset
          </button>
        </div>
      </div>

      <div className="hr-asset-details-summary">
        <div>
          <span>Asset Name</span>
          <strong>{asset.assetName}</strong>
        </div>

        <div>
          <span>Category</span>
          <strong>{asset.category}</strong>
        </div>

        <div>
          <span>Condition</span>
          <strong>{asset.condition}</strong>
        </div>

        <div>
          <span>Status</span>
          <strong>{asset.status}</strong>
        </div>
      </div>

      <section className="hr-asset-details-card">
        <h2>Asset Information</h2>

        <div className="hr-asset-details-grid">
          <div>
            <span>Asset ID</span>
            <strong>{asset.id}</strong>
          </div>

          <div>
            <span>Asset Name</span>
            <strong>{asset.assetName}</strong>
          </div>

          <div>
            <span>Serial Number</span>
            <strong>{asset.serialNumber}</strong>
          </div>

          <div>
            <span>Category</span>
            <strong>{asset.category}</strong>
          </div>

          <div>
            <span>Brand</span>
            <strong>{asset.brand || "Not specified"}</strong>
          </div>

          <div>
            <span>Condition</span>
            <strong>{asset.condition}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong>{asset.status}</strong>
          </div>

          <div>
            <span>Location</span>
            <strong>{asset.location}</strong>
          </div>
        </div>
      </section>

      <section className="hr-asset-details-card">
        <h2>Purchase Information</h2>

        <div className="hr-asset-details-grid">
          <div>
            <span>Purchase Date</span>
            <strong>{asset.purchaseDate || "Not specified"}</strong>
          </div>

          <div>
            <span>Purchase Price</span>
            <strong>{formatAssetCurrency(asset.purchasePrice)}</strong>
          </div>
        </div>
      </section>

      <section className="hr-asset-details-card">
        <h2>Assignment Information</h2>

        <div className="hr-asset-details-grid">
          <div>
            <span>Assigned Employee</span>
            <strong>{asset.assignedTo || "Unassigned"}</strong>
          </div>

          <div>
            <span>Employee ID</span>
            <strong>{asset.employeeId || "Not assigned"}</strong>
          </div>

          <div>
            <span>Assignment Date</span>
            <strong>{asset.assignedDate || "Not assigned"}</strong>
          </div>
        </div>
      </section>

      <section className="hr-asset-details-card">
        <h2>Additional Information</h2>

        <p className="hr-asset-details-notes">
          {asset.notes || "No additional notes."}
        </p>
      </section>
    </div>
  );
}

export default AssetDetails;