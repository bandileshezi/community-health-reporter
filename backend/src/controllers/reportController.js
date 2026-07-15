const reports = require("../models/reportModel");

// CREATE
const createReport = (req, res) => {
  const { title, description, location } = req.body;

  const newReport = {
    id: Date.now(),
    title,
    description,
    location,
    status: "PENDING",
    createdAt: new Date()
  };

  reports.push(newReport);

  res.json({
    message: "Report submitted successfully",
    report: newReport
  });
};

// GET
const getReports = (req, res) => {
  res.json(reports);
};

module.exports = { createReport, getReports };