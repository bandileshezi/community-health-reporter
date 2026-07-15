import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getReports } from "../services/authService";

export default function ReportDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReport();
  }, []);

  async function loadReport() {
    const reports = await getReports();

    const selected = reports.find(
      (r) => String(r.id) === String(id)
    );

    setReport(selected);
  }

  if (!report) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "30px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 5px 15px rgba(0,0,0,.1)"
      }}
    >
      <h1>{report.title}</h1>

      <p><strong>Location:</strong> {report.location}</p>

      <p><strong>Description:</strong></p>

      <p>{report.description}</p>

      <p>
        <strong>Status:</strong> {report.status}
      </p>

      <p>
        <strong>Date:</strong>{" "}
        {new Date(report.createdAt).toLocaleString()}
      </p>

      {report.latitude && report.longitude && (
        <>
          <p>
            <strong>Coordinates:</strong><br />
            {report.latitude}, {report.longitude}
          </p>

          <button
            onClick={() =>
              window.open(
                `https://www.google.com/maps?q=${report.latitude},${report.longitude}`,
                "_blank"
              )
            }
            style={{
              marginRight: 10,
              padding: "10px 15px",
              background: "#2d6cdf",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer"
            }}
          >
            View on Google Maps
          </button>
        </>
      )}

      <button
        onClick={() => navigate("/reports")}
        style={{
          padding: "10px 15px",
          background: "#555",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer"
        }}
      >
        Back
      </button>
    </div>
  );
}