import { useEffect, useState } from "react";
import axios from "axios";

export default function Trips() {
  
  const [search, setSearch] = useState("");
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [stats, setStats] = useState({ totalTrips: 0, totalRevenue: 0, totalPassengers: 0 });

  const [form, setForm] = useState({
    vehiclePlate: "",
    driverName: "",
    route: "",
    startTime: "",
    endTime: "",
    passengers: "",
    fareCollected: "",
    notes: "",
  });

  const API = axios.create({
    baseURL: 'http://localhost:5000/api'
  });

  // Fetch trips
  const fetchTrips = () => {
    API.get("/trips")
      .then((res) => {
        setTrips(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trips:", err);
        setLoading(false);
      });
  };

  // Fetch stats
  const fetchStats = () => {
    API.get("/trips/stats/summary")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => console.error("Error fetching stats:", err));
  };

  useEffect(() => {
    fetchTrips();
    fetchStats();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      vehiclePlate: "",
      driverName: "",
      route: "",
      startTime: "",
      endTime: "",
      passengers: "",
      fareCollected: "",
      notes: "",
    });
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      API.put(`/trips/${editId}`, form)
        .then((res) => {
          setTrips(trips.map((t) => (t._id === editId ? res.data : t)));
          resetForm();
          fetchStats();
          alert("Trip updated successfully!");
        })
        .catch((err) => console.error("Error updating trip:", err));
    } else {
      API.post("/trips", form)
        .then((res) => {
          setTrips([res.data, ...trips]);
          resetForm();
          fetchStats();
          alert("Trip added successfully!");
        })
        .catch((err) => console.error("Error adding trip:", err));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this trip?")) {
      API.delete(`/trips/${id}`)
        .then(() => {
          setTrips(trips.filter((t) => t._id !== id));
          fetchStats();
          alert("Trip deleted!");
        })
        .catch((err) => console.error("Error deleting trip:", err));
    }
  };

  const handleEdit = (trip) => {
    setForm({
      vehiclePlate: trip.vehiclePlate,
      driverName: trip.driverName,
      route: trip.route,
      startTime: trip.startTime.slice(0, 16),
      endTime: trip.endTime.slice(0, 16),
      passengers: trip.passengers,
      fareCollected: trip.fareCollected,
      notes: trip.notes,
    });
    setEditId(trip._id);
  };

  const filteredTrips = trips.filter((t) =>
    t.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
    t.driverName.toLowerCase().includes(search.toLowerCase()) ||
    t.route.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading trips...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>📊 Trips & Revenue</h1>

      {/* STATS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "30px" }}>
        <div style={{ backgroundColor: "#4CAF50", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
          <h3>{stats.totalTrips}</h3>
          <p>Total Trips</p>
        </div>
        <div style={{ backgroundColor: "#2196F3", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
          <h3>Ksh {stats.totalRevenue.toLocaleString()}</h3>
          <p>Total Revenue</p>
        </div>
        <div style={{ backgroundColor: "#ff9800", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
          <h3>{stats.totalPassengers}</h3>
          <p>Total Passengers</p>
        </div>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by vehicle, driver, or route..."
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
        <h2>Log New Trip</h2>
        
        <input
          name="vehiclePlate"
          placeholder="Vehicle Plate (e.g., KBZ 123A)"
          value={form.vehiclePlate}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="driverName"
          placeholder="Driver Name"
          value={form.driverName}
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

        <label style={{ display: "block", marginBottom: "10px" }}>
          Start Time:
          <input
            name="startTime"
            type="datetime-local"
            value={form.startTime}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: "8px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          End Time:
          <input
            name="endTime"
            type="datetime-local"
            value={form.endTime}
            onChange={handleChange}
            required
            style={{ display: "block", width: "100%", padding: "8px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
        </label>

        <input
          name="passengers"
          type="number"
          placeholder="Number of Passengers"
          value={form.passengers}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <input
          name="fareCollected"
          type="number"
          placeholder="Fare Collected (Ksh)"
          value={form.fareCollected}
          onChange={handleChange}
          required
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <textarea
          name="notes"
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <button 
          type="submit"
          style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "10px" }}
        >
          {editId ? "Update Trip" : "Log Trip"}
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

      {/* TRIPS LIST */}
      <div>
        <h2>Trip History ({filteredTrips.length})</h2>
        {filteredTrips.length === 0 ? (
          <p style={{ color: "#999" }}>No trips recorded yet.</p>
        ) : (
          filteredTrips.map((trip) => (
            <div
              key={trip._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
              }}
            >
              <p><strong>Vehicle:</strong> {trip.vehiclePlate} | <strong>Driver:</strong> {trip.driverName} | <strong>Route:</strong> {trip.route}</p>
              <p><strong>Start:</strong> {new Date(trip.startTime).toLocaleString()} | <strong>End:</strong> {new Date(trip.endTime).toLocaleString()}</p>
              <p><strong>Passengers:</strong> {trip.passengers} | <strong>Revenue:</strong> Ksh {trip.fareCollected.toLocaleString()}</p>
              {trip.notes && <p><strong>Notes:</strong> {trip.notes}</p>}

              <button 
                onClick={() => handleEdit(trip)}
                style={{ padding: "8px 15px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "10px" }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(trip._id)}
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