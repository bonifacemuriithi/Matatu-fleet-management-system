import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get("/vehicles/stats/summary")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚍 Fleet Dashboard</h1>

      <div style={grid}>
        <Card title="Total Vehicles" value={stats.total} />
        <Card title="Active" value={stats.active} />
        <Card title="Breakdown" value={stats.breakdown} />
        <Card title="Off-road" value={stats.offRoad} />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={card}>
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "15px",
  marginTop: "20px",
};

const card = {
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
};