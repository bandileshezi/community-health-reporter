import { useEffect, useState } from "react";
import { getReports } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    try {
      const data = await getReports();
      setReports(data);
    } catch (err) {
      console.log("Dashboard error:", err);
    }
  }

  const total = reports.length;

  const pending = reports.filter(r => r.status === "PENDING").length;

  const locations = {};
  reports.forEach(r => {
    locations[r.location] = (locations[r.location] || 0) + 1;
  });

  const topLocation = Object.entries(locations).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return (
    <div style={{ padding: 20 }}>

      <h1>Community Health Dashboard</h1>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>

        <div style={card}>
          <h2>{total}</h2>
          <p>Total Reports</p>
        </div>

        <div style={card}>
          <h2>{pending}</h2>
          <p>Pending Reports</p>
        </div>

        <div style={card}>
          <h2>{topLocation ? topLocation[0] : "N/A"}</h2>
          <p>Most Affected Area</p>
        </div>

      </div>

      <div style={{ marginTop: 30 }}>

        <button onClick={() => navigate("/map")} style={btn}>
          Open Map
        </button>

        <button onClick={() => navigate("/reports")} style={btn}>
          View Reports
        </button>

      </div>

    </div>
  );
}

const card = {
  padding: 20,
  borderRadius: 10,
  background: "#f4f4f4",
  minWidth: 150,
  textAlign: "center"
};

const btn = {
  marginRight: 10,
  padding: "10px 15px",
  border: "none",
  background: "#2d6cdf",
  color: "white",
  borderRadius: 5,
  cursor: "pointer"
};