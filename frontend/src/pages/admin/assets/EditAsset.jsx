import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./AssetForm.css";

const assetTypes = [
  { value: "LAPTOP", label: "Laptop" },
  { value: "PHONE", label: "Phone" },
  { value: "MONITOR", label: "Monitor" },
  { value: "VEHICLE", label: "Vehicle" },
  { value: "ACCESS_CARD", label: "Access Card" },
  { value: "OTHER", label: "Other" },
];

const assetStatuses = [
  { value: "AVAILABLE", label: "Available" },
  { value: "ASSIGNED", label: "Assigned" },
  { value: "RETURNED", label: "Returned" },
  { value: "DAMAGED", label: "Damaged" },
  { value: "LOST", label: "Lost" },
];

const emptyForm = {
  assetName: "",
  assetType: "LAPTOP",
  serialNumber: "",
  brand: "",
  model: "",
  purchaseDate: "",
  assignmentDate: "",
  returnDate: "",
  status: "AVAILABLE",
  description: "",
  employeeId: "",
  assignedById: "",
};

function EditAsset() {
  const { id } = useParams();
  const navigate = useNavigate();

  const goBack = () => navigate("/admin/assets");

  const [form, setForm] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [assetResponse, employeesResponse] = await Promise.all([
          api.get(`/assets/${id}`),
          api.get("/employees"),
        ]);

        const asset = assetResponse.data;

        setForm({
          assetName: asset.assetName || "",
          assetType: asset.assetType || "LAPTOP",
          serialNumber: asset.serialNumber || "",
          brand: asset.brand || "",
          model: asset.model || "",
          purchaseDate: asset.purchaseDate || "",
          assignmentDate: asset.assignmentDate || "",
          returnDate: asset.returnDate || "",
          status: asset.status || "AVAILABLE",
          description: asset.description || "",
          employeeId: asset.employeeId ? String(asset.employeeId) : "",
          assignedById: asset.assignedById
            ? String(asset.assignedById)
            : "",
        });

        setEmployees(employeesResponse.data);
      } catch (err) {
        console.error("Asset information could not be loaded:", err);
        setError("Asset information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.status === "ASSIGNED" && !form.employeeId) {
      setError("Please select an employee for an assigned asset.");
      return;
    }

    if (!form.assignedById) {
      setError("The assigning employee information is missing.");
      return;
    }

    if (
      form.assignmentDate &&
      form.purchaseDate &&
      form.assignmentDate < form.purchaseDate
    ) {
      setError("Assignment date cannot be earlier than purchase date.");
      return;
    }

    if (
      form.returnDate &&
      form.assignmentDate &&
      form.returnDate < form.assignmentDate
    ) {
      setError("Return date cannot be earlier than assignment date.");
      return;
    }

    try {
      setSaving(true);

      if (form.serialNumber.trim()) {
        const existingResponse = await api.get("/assets");

        const serialExists = existingResponse.data.some(
          (asset) =>
            String(asset.id) !== String(id) &&
            asset.serialNumber?.toLowerCase() ===
              form.serialNumber.trim().toLowerCase()
        );

        if (serialExists) {
          setError("This serial number is already registered.");
          return;
        }
      }

      const payload = {
        assetName: form.assetName.trim(),
        assetType: form.assetType,
        serialNumber: form.serialNumber.trim() || null,
        brand: form.brand.trim() || null,
        model: form.model.trim() || null,
        purchaseDate: form.purchaseDate || null,
        assignmentDate: form.assignmentDate || null,
        returnDate: form.returnDate || null,
        status: form.status,
        description: form.description.trim() || null,
        employeeId: form.employeeId ? Number(form.employeeId) : null,
        assignedById: Number(form.assignedById),
      };

      await api.put(`/assets/${id}`, payload);
      goBack();
    } catch (err) {
      console.error("Asset could not be updated:", err);
      setError(
        err.response?.data?.message ||
          "Asset could not be updated. Please check the information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="asset-form-page">
        <button
          type="button"
          className="asset-form-back"
          onClick={goBack}
        >
          ← Back to Assets
        </button>
        <p>Loading asset information...</p>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="asset-form-page">
        <button
          type="button"
          className="asset-form-back"
          onClick={goBack}
        >
          ← Back to Assets
        </button>
        <p>{error || "Asset not found."}</p>
      </div>
    );
  }

  return (
    <div className="asset-form-page">
      <button
        type="button"
        className="asset-form-back"
        onClick={goBack}
      >
        ← Back to Assets
      </button>

      <div className="asset-form-header">
        <h1>Edit Asset</h1>
        <p>Update the company asset information.</p>
      </div>

      <div className="asset-form-card">
        <form onSubmit={handleSubmit}>
          <div className="asset-form-grid">
            <div className="asset-form-group">
              <label>Asset Name *</label>
              <input
                name="assetName"
                value={form.assetName}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="asset-form-group">
              <label>Asset Type *</label>
              <select
                name="assetType"
                value={form.assetType}
                onChange={handleChange}
                required
              >
                {assetTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="asset-form-group">
              <label>Serial Number</label>
              <input
                name="serialNumber"
                value={form.serialNumber}
                onChange={handleChange}
                maxLength={100}
              />
            </div>

            <div className="asset-form-group">
              <label>Brand</label>
              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                maxLength={100}
              />
            </div>

            <div className="asset-form-group">
              <label>Model</label>
              <input
                name="model"
                value={form.model}
                onChange={handleChange}
                maxLength={100}
              />
            </div>

            <div className="asset-form-group">
              <label>Assigned To</label>
              <select
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
              >
                <option value="">Not assigned</option>
                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.firstName} {employee.lastName} (
                    {employee.employeeNumber})
                  </option>
                ))}
              </select>
            </div>

            <div className="asset-form-group">
              <label>Status *</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >
                {assetStatuses.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="asset-form-group">
              <label>Purchase Date</label>
              <input
                type="date"
                name="purchaseDate"
                value={form.purchaseDate}
                onChange={handleChange}
              />
            </div>

            <div className="asset-form-group">
              <label>Assignment Date</label>
              <input
                type="date"
                name="assignmentDate"
                value={form.assignmentDate}
                onChange={handleChange}
              />
            </div>

            <div className="asset-form-group">
              <label>Return Date</label>
              <input
                type="date"
                name="returnDate"
                value={form.returnDate}
                onChange={handleChange}
              />
            </div>

            <div className="asset-form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                maxLength={500}
                placeholder="Additional information..."
              />
            </div>
          </div>

          {error && (
            <p style={{ color: "#dc2626", fontSize: 13, marginTop: 15 }}>
              {error}
            </p>
          )}

          <div className="asset-form-actions">
            <button
              type="button"
              className="asset-form-cancel-btn"
              onClick={goBack}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="asset-form-primary-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditAsset;