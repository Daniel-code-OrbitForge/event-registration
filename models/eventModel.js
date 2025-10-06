// /models/eventModel.js
// In-memory storage (active)
const events = [
  { id: 1, name: "Tech Conference 2025", date: "2025-10-15", location: "Accra International Center" },
  { id: 2, name: "AI & Innovation Summit", date: "2025-11-01", location: "Virtual" },
  { id: 3, name: "Startup Pitch Night", date: "2025-12-05", location: "Impact Hub Accra" }
];

const registrations = []; // each: { id, eventId, userName, email }

// Functions
function getEvents() {
  return events;
}

function getEventById(id) {
  return events.find(e => e.id === Number(id));
}

function registerUser(eventId, userName, email) {
  const event = getEventById(eventId);
  if (!event) return null;

  const registration = {
    id: registrations.length + 1,
    eventId,
    userName,
    email
  };

  registrations.push(registration);
  return registration;
}

function getRegistrationsForEvent(eventId) {
  return registrations.filter(r => r.eventId === eventId);
}

function getAllRegistrations() {
  return registrations;
}

/*
------------------ Commented DB example (for learning (if using a db)) ------------------

This shows how you'd replace the above with MongoDB/Mongoose.
Uncomment and edit only when you actually install mongoose and want persistence.

const mongoose = require("../db/db"); // your db.js would export mongoose connection

const eventSchema = new mongoose.Schema({
  name: String,
  date: String,
  location: String
});

const registrationSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  userName: String,
  email: String
});

const Event = mongoose.model("Event", eventSchema);
const Registration = mongoose.model("Registration", registrationSchema);

// DB functions:
// async function getEventsDB() { return await Event.find(); }
// async function registerUserDB(eventId, userName, email) {
//   const reg = new Registration({ eventId, userName, email });
//   return await reg.save();
// }
------------------------------------------------------------------------
*/

module.exports = {
  getEvents,
  getEventById,
  registerUser,
  getRegistrationsForEvent,
  getAllRegistrations
};
