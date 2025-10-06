// /routes/eventRoutes.js
const express = require("express");
const router = express.Router();

const {
  getEvents,
  getEventById,
  registerUser,
  getRegistrationsForEvent,
  getAllRegistrations
} = require("../models/eventModel");

// GET /api/events
router.get("/events", (req, res) => {
  res.json(getEvents());
});

// GET /api/events/:id
router.get("/events/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const event = getEventById(id);
  if (event) return res.json(event);
  return res.status(404).json({ error: "Event not found" });
});

// POST /api/events/:id/register
// Body: { userName: "...", email: "..." }
router.post("/events/:id/register", (req, res) => {
  const id = parseInt(req.params.id);
  const { userName, email } = req.body;

  if (!userName || !email) {
    return res.status(400).json({ error: "userName and email are required" });
  }

  const registration = registerUser(id, userName, email);
  if (!registration) return res.status(404).json({ error: "Event not found" });

  return res.json({ message: "Registration successful", registration });
});

// GET /api/events/:id/registrations
router.get("/events/:id/registrations", (req, res) => {
  const id = parseInt(req.params.id);
  res.json(getRegistrationsForEvent(id));
});

// GET /api/admin/registrations
router.get("/admin/registrations", (req, res) => {
  res.json(getAllRegistrations());
});

module.exports = router;
