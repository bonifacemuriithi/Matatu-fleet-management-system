import { useEffect, useState } from "react";
import axios from "axios";

export default function Vehicles() {
  
  const [search, setSearch] = useState("");
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    plateNumber: "",
    route: "",
    capacity: "",
    driver: "",
    status: "active",
  });

  const API = axios.create({
    baseURL: 'http://localhost:5000/api'
  });

  // Fetch vehicles
  const fetchVehicles = () => {
    API.get("/vehicles")
      .then((res) => {
        setVehicles(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching vehicles:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Reset form
  const resetForm = () => {
    setForm({
      plateNumber: "",
      route: "",
      capacity: "",
      driver: "",
      status: "active",
    });
    setEditId(null);
  };

  // Submit (CREATE or UPDATE)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      API.put(`/vehicles/${editId}`, form)
        .then((res) => {
          setVehicles(
            vehicles.map((v) =>
              v._id === editId ? res.data : v
            )
          );
          resetForm();
          alert("Vehicle updated successfully!");
        })
        .catch((err) => console.error("Error updating vehicle:", err));
    } else {
      // CREATE
      API.post("/vehicles", form)
        .then((res) => {
          setVehicles([...vehicles, res.data]);
          resetForm();
          alert("Vehicle added successfully!");
        })
        .catch((err) => console.error("Error adding vehicle:", err));
    }
  };

  // Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      API.delete(`/vehicles/${id}`)
        .then(() => {
          setVehicles(vehicles.filter((v) => v._id !== id));
          alert("Vehicle deleted successfully!");
        })
        .catch((err) => console.error("Error deleting vehicle:", err));
    }
  };

  // Edit
  const handleEdit = (vehicle) => {
    setForm({
      plateNumber: vehicle.plateNumber,
      route: vehicle.route,
      capacity: vehicle.capacity,
      driver: vehicle.driver,
      status: vehicle.status,
    });
    setEditId(vehicle._id);
  };

  // Filter vehicles based on search
  const filteredVehicles = vehicles.filter((v) =>
    v.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
    v.route.toLowerCase().includes(search.toLowerCase()) ||
    v.driver.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading vehicles...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>🚍 Vehicles Management</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by plate, route, or driver..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          fontSize: "16px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          boxSizing: "border-box",
        }}
      />

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px", border: "1px solid #ddd", padding: "15px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
        <h2>Add/Edit Vehicle</h2>
        
        <input
          name="plateNumber"
          placeholder="Plate Number (e.g., KBZ 123A)"
          value={form.plateNumber}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="route"
          placeholder="Route (e.g., 46, 58)"
          value={form.route}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="capacity"
          type="number"
          placeholder="Capacity"
          value={form.capacity}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="driver"
          placeholder="Driver Name"
          value={form.driver}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        >
          <option value="active">Active</option>
          <option value="breakdown">Breakdown</option>
          <option value="off-road">Off-road</option>
        </select>

        <button 
          type="submit"
          style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "10px" }}
        >
          {editId ? "Update Vehicle" : "Add Vehicle"}
        </button>

        {editId && (
          <button 
            type="button" 
            onClick={resetForm}
            style={{ padding: "10px 20px", backgroundColor: "#888", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* RESULTS COUNT */}
      <p style={{ color: "#666", marginBottom: "10px", fontSize: "14px" }}>
        Found <strong>{filteredVehicles.length}</strong> vehicle(s)
      </p>

      {/* LIST */}
      <div>
        {filteredVehicles.length === 0 ? (
          <p style={{ color: "#999", textAlign: "center", padding: "20px" }}>No vehicles match your search.</p>
        ) : (
          filteredVehicles.map((v) => (
            <div
              key={v._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
              }}
            >
              <p><strong>Plate:</strong> {v.plateNumber}</p>
              <p><strong>Route:</strong> {v.route}</p>
              <p><strong>Capacity:</strong> {v.capacity} passengers</p>
              <p><strong>Driver:</strong> {v.driver}</p>
              <p>
                <strong>Status:</strong> 
                <span style={{
                  marginLeft: "10px",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  backgroundColor: v.status === "active" ? "#4CAF50" : v.status === "breakdown" ? "#f44336" : "#ff9800",
                  color: "white"
                }}>
                  {v.status}
                </span>
              </p>

              <button 
                onClick={() => handleEdit(v)}
                style={{ padding: "8px 15px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "10px" }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(v._id)}
                style={{ padding: "8px 15px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}