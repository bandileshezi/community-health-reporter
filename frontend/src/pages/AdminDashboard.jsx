import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "30px",
      }}
    >
      <h1
        style={{
          color: "#d9534f",
          marginBottom: "10px",
        }}
      >
        🛡 Administrator Dashboard
      </h1>

      <p
        style={{
          color: "#666",
          marginBottom: "40px",
        }}
      >
        Manage community health reports and monitor submitted cases.
      </p>

      {/* Statistics */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        <div style={card}>
          <h2>📋</h2>
          <h3>Manage Reports</h3>
          <p>Review all submitted reports.</p>
        </div>

        <div style={card}>
          <h2>🟡</h2>
          <h3>Update Status</h3>
          <p>Change reports to In Progress or Resolved.</p>
        </div>

        <div style={card}>
          <h2>📍</h2>
          <h3>Monitor Hotspots</h3>
          <p>Identify highly affected locations.</p>
        </div>
      </div>

      {/* Navigation Buttons */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <button
          style={primaryButton}
          onClick={() => navigate("/reports")}
        >
          Manage Reports
        </button>

        <button
          style={secondaryButton}
          onClick={() => navigate("/map")}
        >
          View Hotspot Map
        </button>

        <button
          style={secondaryButton}
          onClick={() => navigate("/dashboard")}
        >
          Citizen Dashboard
        </button>

        <button
          style={logoutButton}
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

const card = {
  flex: 1,
  minWidth: "220px",
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,.1)",
  textAlign: "center",
};

const primaryButton = {
  padding: "12px 22px",
  border: "none",
  borderRadius: "8px",
  background: "#d9534f",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const secondaryButton = {
  padding: "12px 22px",
  border: "none",
  borderRadius: "8px",
  background: "#2d6cdf",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const logoutButton = {
  padding: "12px 22px",
  border: "none",
  borderRadius: "8px",
  background: "#444",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};