import { useState } from "react";
import { createReport } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function ReportForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Submitting report...");

      const data = await createReport({
        title,
        description,
        location,
      });

      console.log("Response:", data);

      if (data?.message) {
        alert(data.message);

        // clear form
        setTitle("");
        setDescription("");
        setLocation("");

        // go to reports page
        navigate("/reports");
      } else {
        alert("Failed to submit report");
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("Server error - check console");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f8",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "30px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Submit Health Report</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ ...inputStyle, height: "100px" }}
          />

          <button type="submit" style={buttonStyle}>
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  background: "#2d6cdf",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};