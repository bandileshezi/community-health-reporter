import { useEffect, useState } from "react";
import {
  getReports,
  updateReportStatus,
} from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function ReportsDashboard() {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    try {
      const data = await getReports();

      // =============================
      // ADMIN CAN SEE EVERYTHING
      // =============================
      if (role === "admin") {
        setReports(data);
      }

      // =============================
      // CITIZENS SEE ONLY THEIR REPORTS
      // =============================
      else {
        const myReports = data.filter(
          (report) =>
            report.createdBy &&
            report.createdBy.id === user.id
        );

        setReports(myReports);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function changeStatus(id, status) {
    try {
      await updateReportStatus(id, status);
      loadReports();
    } catch (err) {
      console.log(err);
      alert("Failed to update report.");
    }
  }

  return (
    <div style={container}>
      <div style={header}>
        <h1>
          {role === "admin"
            ? "All Community Reports"
            : "My Reports"}
        </h1>

        <button
          style={button}
          onClick={() => navigate("/report")}
        >
          + New Report
        </button>
      </div>

      {reports.length === 0 ? (
        <div style={emptyCard}>
          <h3>No reports available.</h3>
        </div>
      ) : (
        reports.map((report) => (
          <div key={report.id} style={card}>
            <h2>{report.title}</h2>

            <p>
              <b>Location:</b> {report.location}
            </p>

            <p>{report.description}</p>

            <br />

            {/* ========================= */}
            {/* ADMIN CAN CHANGE STATUS */}
            {/* ========================= */}

            {role === "admin" ? (
              <>
                <b>Status</b>

                <br />
                <br />

                <select
                  value={report.status}
                  onChange={(e) =>
                    changeStatus(
                      report.id,
                      e.target.value
                    )
                  }
                  style={select}
                >
                  <option value="PENDING">
                    🟡 PENDING
                  </option>

                  <option value="IN PROGRESS">
                    🔵 IN PROGRESS
                  </option>

                  <option value="RESOLVED">
                    🟢 RESOLVED
                  </option>
                </select>
              </>
            ) : (
              <>
                <b>Status</b>

                <br />
                <br />

                <span
                  style={{
                    ...statusBadge,
                    background:
                      report.status === "PENDING"
                        ? "#ffc107"
                        : report.status ===
                          "IN PROGRESS"
                        ? "#17a2b8"
                        : "#28a745",
                  }}
                >
                  {report.status}
                </span>
              </>
            )}

            <p
              style={{
                marginTop: 20,
                color: "#777",
              }}
            >
              {new Date(
                report.createdAt
              ).toLocaleString()}
            </p>

            {/* Show owner only to Admin */}

            {role === "admin" && report.createdBy && (
              <p
                style={{
                  color: "#666",
                  fontSize: "14px",
                }}
              >
                <b>Submitted By:</b>{" "}
                {report.createdBy.name}
                <br />
                {report.createdBy.email}
              </p>
            )}

            <button
              style={detailsButton}
              onClick={() =>
                navigate(`/reports/${report.id}`)
              }
            >
              View Details
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const container = {
  padding: 40,
  maxWidth: "900px",
  margin: "auto",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 30,
};

const button = {
  padding: "12px 18px",
  background: "#2d6cdf",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
};

const card = {
  background: "white",
  padding: 25,
  borderRadius: 12,
  boxShadow: "0 5px 15px rgba(0,0,0,.1)",
  marginBottom: 20,
};

const emptyCard = {
  padding: 40,
  background: "white",
  borderRadius: 10,
  textAlign: "center",
};

const select = {
  padding: 10,
  borderRadius: 8,
  width: 220,
};

const statusBadge = {
  display: "inline-block",
  padding: "8px 18px",
  color: "white",
  borderRadius: 20,
  fontWeight: "bold",
};

const detailsButton = {
  marginTop: 20,
  padding: "10px 16px",
  background: "#2d6cdf",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
};