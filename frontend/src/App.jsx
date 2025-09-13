import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchKpis = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/kpis");
      setKpis(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching KPIs:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKpis();
    const interval = setInterval(fetchKpis, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <h2 style={{ padding: "20px" }}>Loading dashboard...</h2>;
  if (!kpis) return <h2 style={{ padding: "20px" }}>No data available</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Hospital Dashboard</h1>

      <div style={{ display: "flex", marginBottom: "20px" }}>
        <div className="card">
          <h3>Total Beds</h3>
          <p>{kpis.total_beds}</p>
        </div>
        <div className="card">
          <h3>Occupancy %</h3>
          <p>{kpis.occupancy_pct}%</p>
        </div>
        <div className="card">
          <h3>Staff on Shift</h3>
          <p>{kpis.staff_on_shift}</p>
        </div>
      </div>

      <h2>Wards</h2>
      <table style={{ marginBottom: "20px" }}>
        <thead>
          <tr>
            <th>Ward</th>
            <th>Total Beds</th>
            <th>Occupied</th>
            <th>Available</th>
          </tr>
        </thead>
        <tbody>
          {kpis.wards.map((ward) => (
            <tr key={ward.ward}>
              <td>{ward.ward}</td>
              <td>{ward.beds_total}</td>
              <td>{ward.beds_occupied}</td>
              <td>{ward.beds_available}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Forecast</h2>
      <ul>
        {kpis.forecast.map((f, index) => (
          <li key={index}>
            {f.hour} → Predicted Occupancy: {f.predicted_occupancy}%
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
