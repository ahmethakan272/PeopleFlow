import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";
import "./AssetForm.css";

const initialForm = {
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

function CreateAsset() {
  const navigate = useNavigate();
  const { roles } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [employeesLoading, setEmployeesLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setEmployeesLoading(true);

        const [employeesResponse, currentEmployeeResponse] =
          await Promise.all([
            api.get("/employees"),
            api.get("/employees/me"),
          ]);

        setEmployees(employeesResponse.data);

        const currentEmployee = currentEmployeeResponse.data;

        setForm((prev) => ({
          ...prev,
          assignedById: currentEmployee.id
            ? String(currentEmployee.id)
            : "",
        }));
      } catch (err) {
        console.error("Form data could not be loaded:", err);
        setError(
          "Employee information could not be loaded. Please check your access permissions."
        );
      } finally {
        setEmployeesLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.status === "ASSIGNED" && !form.employeeId) {
      setError("Please select an employee for an assigned asset.");
      return;
    }

    if (!form.assignedById) {
      setError("The assigning employee could not be identified.");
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
      setLoading(true);

      if (form.serialNumber.trim()) {
        const existingResponse = await api.get("/assets");
        const serialExists = existingResponse.data.some(
          (asset) =>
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

      await api.post("/assets", payload);
      navigate("/admin/assets");
    } catch (err) {
      console.error("Asset could not be created:", err);
      setError(
        err.response?.data?.message ||
          "Asset could not be created. Please check the information."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="asset-form-page">
      <button
        type="button"
        className="asset-form-back"
        onClick={() => navigate("/admin/assets")}
      >
        ← Back to Assets
      </button>

      <div className="asset-form-header">
        <h1>Add New Asset</h1>
        <p>Enter the company asset information below.</p>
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
                placeholder="e.g. MacBook Pro"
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
                placeholder="e.g. PF-LT-006"
                maxLength={100}
              />
            </div>

            <div className="asset-form-group">
              <label>Brand</label>
              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="Brand"
                maxLength={100}
              />
            </div>

            <div className="asset-form-group">
              <label>Model</label>
              <input
                name="model"
                value={form.model}
                onChange={handleChange}
                placeholder="Model"
                maxLength={100}
              />
            </div>

            <div className="asset-form-group">
              <label>Assigned To</label>
              <select
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
                disabled={employeesLoading}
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
                placeholder="Additional information..."
                maxLength={500}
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
              onClick={() => navigate("/admin/assets")}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="asset-form-primary-btn"
              disabled={loading || employeesLoading}
            >
              {loading ? "Saving..." : "Add Asset"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateAsset;