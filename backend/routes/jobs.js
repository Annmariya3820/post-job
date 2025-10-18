const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// ✅ GET all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error("GET /jobs error:", err.message);
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});

// ✅ POST a new job
router.post("/", async (req, res) => {
  const { title, company, category, location, description } = req.body;

  if (!title || !company || !category)
    return res.status(400).json({ error: "Required fields missing" });

  try {
    const newJob = new Job({ title, company, category, location, description });
    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    console.error("POST /jobs error:", err.message);
    res.status(500).json({ error: "Failed to add job" });
  }
});

// ✅ DELETE a job
router.delete("/:id", async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);
    if (!deletedJob) return res.status(404).json({ error: "Job not found" });
    res.json({ message: "Job deleted successfully" });
  } catch (err) {
    console.error("DELETE /jobs error:", err.message);
    res.status(500).json({ error: "Failed to delete job" });
  }
});

module.exports = router;
