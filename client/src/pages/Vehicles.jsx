import { useEffect, useState } from "react";
import API from "../services/api";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    plateNumber: "",
    route: "",
    capacity: "",
    driver: "",
    status: "active",
  });

  const [editId, setEditId] = useState(null);

  // Fetch vehicles
  const fetchVehicles = () => {
    API.get("/vehicles")
      .then((res) => {
        setVehicles(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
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

  // Submit (create or update)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      API.put(`/vehicles/${editId}`, form)
        .then((res) => {
          setVehicles(
            vehicles.map((v) => (v._id === editId ? res.data : v))
          );
          resetForm();
        })
        .catch((err) => console.error(err));
    } else {
      // CREATE
      API.post("/vehicles", form)
        .then((res) => {
          setVehicles([...vehicles, res.data]);
          resetForm();
        })
        .catch((err) => console.error(err));
    }
  };

  // Delete
  const handleDelete = (id) => {
    API.delete(`/vehicles/${id}`)
      .then(() => {
        setVehicles(vehicles.filter((v) => v._id !== id));
      })
      .catch((err) => console.error(err));
  };

  // Edit
  const handleEdit = (vehicle) => {
    setForm(vehicle);
    setEditId(vehicle._id);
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

  if (loading) return <p>Loading vehicles...</p>;

  return (
    <div>
      <h1>Vehicles 🚍</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="plateNumber"
          placeholder="Plate Number"
          value={form.plateNumber}
          onChange={handleChange}
          required
        />
        <input
          name="route"
          placeholder="Route"
          value={form.route}
          onChange={handleChange}
          required
        />
        <input
          name="capacity"
          type="number"
          placeholder="Capacity"
          value={form.capacity}
          onChange={handleChange}
          required
        />
        <input
          name="driver"
          placeholder="Driver"
          value={form.driver}
          onChange={handleChange}
          required
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="active">Active</option>
          <option value="breakdown">Breakdown</option>
          <option value="off-road">Off-road</option>
        </select>

        <button type="submit">
          {editId ? "Update Vehicle" : "Add Vehicle"}
        </button>

        {editId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {/* LIST */}
      {vehicles.map((v) => (
        <div
          key={v._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <p><strong>Plate:</strong> {v.plateNumber}</p>
          <p><strong>Route:</strong> {v.route}</p>
          <p><strong>Capacity:</strong> {v.capacity}</p>
          <p><strong>Driver:</strong> {v.driver}</p>
          <p><strong>Status:</strong> {v.status}</p>

          <button onClick={() => handleEdit(v)}>Edit</button>

          <button
            onClick={() => handleDelete(v._id)}
            style={{
              marginLeft: "10px",
              background: "red",
              color: "white",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}