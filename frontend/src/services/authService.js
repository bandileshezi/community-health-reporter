const API_URL = "http://localhost:5000/api/auth";
const REPORT_API = "http://localhost:5000/api/reports";

// =======================
// AUTH
// =======================

export async function loginUser(data) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  return res.json();
}

export async function registerUser(data) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Registration failed");
  }

  return res.json();
}

// =======================
// REPORTS
// =======================

// Create Report
export async function createReport(reportData) {
  // Get the logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  const res = await fetch(REPORT_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...reportData,

      createdBy: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to submit report");
  }

  return res.json();
}

// Get All Reports
export async function getReports() {
  const res = await fetch(REPORT_API);

  if (!res.ok) {
    throw new Error("Failed to fetch reports");
  }

  return res.json();
}

// Get Single Report
export async function getReport(id) {
  const res = await fetch(`${REPORT_API}/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch report");
  }

  return res.json();
}

// Update Report Status
export async function updateReportStatus(id, status) {
  const res = await fetch(`${REPORT_API}/${id}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    throw new Error("Failed to update report status");
  }

  return res.json();
}