import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  // Citizen Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Administrator Login
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const navigate = useNavigate();

  // ==========================
  // Citizen Login
  // ==========================
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser({
        email,
        password,
      });

      if (data.token && data.role === "citizen") {
        // Save authentication
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        // Save logged-in user
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: data.id,
            name: data.name,
            email: data.email,
            role: data.role,
          })
        );

        navigate("/dashboard");
      } else {
        alert(data.message || "Invalid citizen login.");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed.");
    }
  };

  // ==========================
  // Administrator Login
  // ==========================
  const handleAdminLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser({
        email: adminEmail,
        password: adminPassword,
      });

      if (data.token && data.role === "admin") {
        // Save authentication
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        // Save logged-in administrator
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: data.id,
            name: data.name,
            email: data.email,
            role: data.role,
          })
        );

        navigate("/admin");
      } else {
        alert(data.message || "Invalid administrator credentials.");
      }
    } catch (err) {
      console.error(err);
      alert("Administrator login failed.");
    }
  };

  return (
    <div className="auth-page">
      <div
        className="auth-box"
        style={{
          maxWidth: "500px",
          padding: "35px",
        }}
      >
        <h1 className="app-title">
          Community Health Reporter
        </h1>

        <p className="subtitle">
          Report and track community health issues in real time.
        </p>

        {/* ================= Citizen Login ================= */}

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "25px",
          }}
        >
          <h2
            style={{
              color: "#2d6cdf",
              marginBottom: "15px",
            }}
          >
            👤 Citizen Login
          </h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
              Login
            </button>
          </form>

          <p className="switch-text">
            Don't have an account?
            <br />
            <Link to="/register">
              Register Here
            </Link>
          </p>
        </div>

        {/* ================= Administrator Login ================= */}

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            background: "#f8f9fa",
          }}
        >
          <h2
            style={{
              color: "#d9534f",
              marginBottom: "10px",
            }}
          >
            🛡 Administrator Portal
          </h2>

          <p
            style={{
              fontSize: "14px",
              color: "#666",
              marginBottom: "20px",
            }}
          >
            Authorized Health Officials Only
          </p>

          <form onSubmit={handleAdminLogin}>
            <input
              type="email"
              placeholder="Administrator Email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Administrator Password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
            />

            <button
              type="submit"
              style={{
                background: "#d9534f",
              }}
            >
              Administrator Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}