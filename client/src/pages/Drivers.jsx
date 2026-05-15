import { useEffect, useState } from "react";
import axios from "axios";

export default function Drivers() {
  
  const [search, setSearch] = useState("");
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    licenseNumber: "",
    licenseExpiry: "",
    assignedVehicle: "Unassigned",
    status: "active",
  });

  const API = axios.create({
    baseURL: 'http://localhost:5000/api'
  });

  // Fetch drivers
  const fetchDrivers = () => {
    API.get("/drivers")
      .then((res) => {
        setDrivers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching drivers:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Reset form
  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      licenseNumber: "",
      licenseExpiry: "",
      assignedVehicle: "Unassigned",
      status: "active",
    });
    setEditId(null);
  };

  // Submit (CREATE or UPDATE)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      API.put(`/drivers/${editId}`, form)
        .then((res) => {
          setDrivers(
            drivers.map((d) =>
              d._id === editId ? res.data : d
            )
          );
          resetForm();
          alert("Driver updated successfully!");
        })
        .catch((err) => console.error("Error updating driver:", err));
    } else {
      // CREATE
      API.post("/drivers", form)
        .then((res) => {
          setDrivers([...drivers, res.data]);
          resetForm();
          alert("Driver added successfully!");
        })
        .catch((err) => console.error("Error adding driver:", err));
    }
  };

  // Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this driver?")) {
      API.delete(`/drivers/${id}`)
        .then(() => {
          setDrivers(drivers.filter((d) => d._id !== id));
          alert("Driver deleted successfully!");
        })
        .catch((err) => console.error("Error deleting driver:", err));
    }
  };

  // Edit
  const handleEdit = (driver) => {
    setForm({
      name: driver.name,
      phone: driver.phone,
      licenseNumber: driver.licenseNumber,
      licenseExpiry: driver.licenseExpiry.split('T')[0],
      assignedVehicle: driver.assignedVehicle,
      status: driver.status,
    });
    setEditId(driver._id);
  };

  // Filter drivers based on search
  const filteredDrivers = drivers.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.phone.toLowerCase().includes(search.toLowerCase()) ||
    d.licenseNumber.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading drivers...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>👨‍✈️ Drivers Management</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by name, phone, or license number..."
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
        <h2>Add/Edit Driver</h2>
        
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="licenseNumber"
          placeholder="License Number"
          value={form.licenseNumber}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="licenseExpiry"
          type="date"
          placeholder="License Expiry Date"
          value={form.licenseExpiry}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="assignedVehicle"
          placeholder="Assigned Vehicle (e.g., KBZ 123A)"
          value={form.assignedVehicle}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        >
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="inactive">Inactive</option>
        </select>

        <button 
          type="submit"
          style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "10px" }}
        >
          {editId ? "Update Driver" : "Add Driver"}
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
        Found <strong>{filteredDrivers.length}</strong> driver(s)
      </p>

      {/* LIST */}
      <div>
        {filteredDrivers.length === 0 ? (
          <p style={{ color: "#999", textAlign: "center", padding: "20px" }}>No drivers match your search.</p>
        ) : (
          filteredDrivers.map((d) => (
            <div
              key={d._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
              }}
            >
              <p><strong>Name:</strong> {d.name}</p>
              <p><strong>Phone:</strong> {d.phone}</p>
              <p><strong>License Number:</strong> {d.licenseNumber}</p>
              <p><strong>License Expires:</strong> {new Date(d.licenseExpiry).toLocaleDateString()}</p>
              <p><strong>Assigned Vehicle:</strong> {d.assignedVehicle}</p>
              <p>
                <strong>Status:</strong> 
                <span style={{
                  marginLeft: "10px",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  backgroundColor: d.status === "active" ? "#4CAF50" : d.status === "suspended" ? "#ff9800" : "#ccc",
                  color: "white"
                }}>
                  {d.status}
                </span>
              </p>

              <button 
                onClick={() => handleEdit(d)}
                style={{ padding: "8px 15px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "10px" }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(d._id)}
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