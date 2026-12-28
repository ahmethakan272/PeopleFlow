import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAssetById,
  getAssets,
  updateAsset,
} from "./assetsData";
import "./AssetForm.css";

function EditAsset() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    assetName: "",
    serialNumber: "",
    category: "Laptop",
    brand: "",
    purchaseDate: "",
    purchasePrice: "",
    condition: "Good",
    status: "Available",
    assignedTo: "",
    employeeId: "",
    assignedDate: "",
    location: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const asset = getAssetById(id);

    if (!asset) {
      setError("Asset not found.");
      setLoading(false);
      return;
    }

    setFormData({
      assetName: asset.assetName || "",
      serialNumber: asset.serialNumber || "",
      category: asset.category || "Laptop",
      brand: asset.brand || "",
      purchaseDate: asset.purchaseDate || "",
      purchasePrice: asset.purchasePrice ?? "",
      condition: asset.condition || "Good",
      status: asset.status || "Available",
      assignedTo: asset.assignedTo || "",
      employeeId: asset.employeeId || "",
      assignedDate: asset.assignedDate || "",
      location: asset.location || "",
      notes: asset.notes || "",
    });

    setLoading(false);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.assetName.trim() ||
      !formData.serialNumber.trim() ||
      !formData.category ||
      !formData.purchaseDate ||
      !formData.location.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(formData.purchasePrice) < 0) {
      setError("Purchase price cannot be negative.");
      return;
    }

    const duplicateSerial = getAssets().some(
      (asset) =>
        asset.id !== id &&
        asset.serialNumber?.toLowerCase() ===
          formData.serialNumber.trim().toLowerCase()
    );

    if (duplicateSerial) {
      setError("Another asset already uses this serial number.");
      return;
    }

    if (formData.status === "Assigned") {
      if (!formData.assignedTo.trim() || !formData.employeeId.trim()) {
        setError("Assigned assets must have an employee name and ID.");
        return;
      }

      if (!formData.assignedDate) {
        setError("Please enter the assignment date.");
        return;
      }
    }

    updateAsset(id, {
      ...formData,
      assetName: formData.assetName.trim(),
      serialNumber: formData.serialNumber.trim(),
      brand: formData.brand.trim(),
      purchasePrice: Number(formData.purchasePrice) || 0,
      assignedTo:
        formData.status === "Assigned" ? formData.assignedTo.trim() : "",
      employeeId:
        formData.status === "Assigned" ? formData.employeeId.trim() : "",
      assignedDate:
        formData.status === "Assigned" ? formData.assignedDate : "",
      notes: formData.notes.trim(),
    });

    navigate(`/hr/assets/${id}`);
  };

  if (loading) {
    return <div className="hr-asset-form-page">Loading...</div>;
  }

  if (error && !formData.assetName) {
    return (
      <div className="hr-asset-form-page">
        <div className="hr-asset-form-error">{error}</div>

        <button
          type="button"
          className="hr-asset-cancel-btn"
          onClick={() => navigate("/hr/assets")}
        >
          Back to Assets
        </button>
      </div>
    );
  }

  return (
    <div className="hr-asset-form-page">
      <div className="hr-asset-form-header">
        <h1>Edit Asset</h1>
        <p>Update company asset information.</p>
      </div>

      {error && <div className="hr-asset-form-error">{error}</div>}

      <form className="hr-asset-form" onSubmit={handleSubmit}>
        <div className="hr-asset-form-section">
          <h3>Asset Information</h3>

          <div className="hr-asset-form-grid">
            <div className="hr-asset-form-group">
              <label>Asset Name *</label>
              <input
                name="assetName"
                value={formData.assetName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Serial Number *</label>
              <input
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Laptop">Laptop</option>
                <option value="Desktop">Desktop</option>
                <option value="Monitor">Monitor</option>
                <option value="Mobile Phone">Mobile Phone</option>
                <option value="Tablet">Tablet</option>
                <option value="Keyboard">Keyboard</option>
                <option value="Mouse">Mouse</option>
                <option value="Furniture">Furniture</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="hr-asset-form-group">
              <label>Brand</label>
              <input
                name="brand"
                value={formData.brand}
                onChange={handleChange}
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Condition</label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
              >
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
            </div>

            <div className="hr-asset-form-group">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Assigned">Assigned</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Retired">Retired</option>
              </select>
            </div>
          </div>
        </div>

        <div className="hr-asset-form-section">
          <h3>Purchase Information</h3>

          <div className="hr-asset-form-grid">
            <div className="hr-asset-form-group">
              <label>Purchase Date *</label>
              <input
                type="date"
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Purchase Price (TRY)</label>
              <input
                type="number"
                name="purchasePrice"
                min="0"
                step="0.01"
                value={formData.purchasePrice}
                onChange={handleChange}
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="hr-asset-form-section">
          <h3>Assignment Information</h3>

          <div className="hr-asset-form-grid">
            <div className="hr-asset-form-group">
              <label>Assigned Employee</label>
              <input
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                disabled={formData.status !== "Assigned"}
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Employee ID</label>
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                disabled={formData.status !== "Assigned"}
              />
            </div>

            <div className="hr-asset-form-group">
              <label>Assignment Date</label>
              <input
                type="date"
                name="assignedDate"
                value={formData.assignedDate}
                onChange={handleChange}
                disabled={formData.status !== "Assigned"}
              />
            </div>
          </div>
        </div>

        <div className="hr-asset-form-section">
          <h3>Additional Information</h3>

          <div className="hr-asset-form-grid">
            <div className="hr-asset-form-group full">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="hr-asset-form-actions">
          <button
            type="button"
            className="hr-asset-cancel-btn"
            onClick={() => navigate(`/hr/assets/${id}`)}
          >
            Cancel
          </button>

          <button type="submit" className="hr-asset-submit-btn">
            Update Asset
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditAsset;