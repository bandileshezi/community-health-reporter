import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const data = await registerUser({
      name,
      email,
      password,
    });

    if (data.message) {
      alert(data.message);
      navigate("/");
    } else {
      alert("Registration failed");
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
          Create your citizen account to report community health issues.
        </p>

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <h2
            style={{
              color: "#2d6cdf",
              marginBottom: "20px",
            }}
          >
            👤 Citizen Registration
          </h2>

          <form onSubmit={handleRegister}>
            <input
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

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
              Create Account
            </button>
          </form>

          <p className="switch-text">
            Already have an account?
            <br />
            <Link to="/">
              Login Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}