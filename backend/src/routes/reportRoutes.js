const express = require("express");
const router = express.Router();

let reports = [];

// =====================
// CREATE REPORT
// =====================
router.post("/", (req, res) => {
  const {
    title,
    description,
    location,
    latitude,
    longitude,
    createdBy,
  } = req.body;

  const newReport = {
    id: Date.now(),
    title,
    description,
    location,
    latitude: latitude || null,
    longitude: longitude || null,

    // Owner of this report
    createdBy,

    status: "PENDING",
    createdAt: new Date(),
  };

  reports.push(newReport);

  res.status(201).json({
    message: "Report submitted successfully",
    report: newReport,
  });
});

// =====================
// GET ALL REPORTS
// =====================
router.get("/", (req, res) => {
  res.json(reports);
});

// =====================
// GET SINGLE REPORT
// =====================
router.get("/:id", (req, res) => {
  const report = reports.find(
    (r) => r.id === Number(req.params.id)
  );

  if (!report) {
    return res.status(404).json({
      message: "Report not found",
    });
  }

  res.json(report);
});

// =====================
// UPDATE REPORT STATUS
// =====================
router.put("/:id/status", (req, res) => {
  const { status } = req.body;

  const report = reports.find(
    (r) => r.id === Number(req.params.id)
  );

  if (!report) {
    return res.status(404).json({
      message: "Report not found",
    });
  }

  // Allow only valid statuses
  const validStatuses = [
    "PENDING",
    "IN PROGRESS",
    "RESOLVED",
  ];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid status",
    });
  }

  report.status = status;

  res.json({
    message: "Report status updated successfully",
    report,
  });
});

module.exports = router;