// server.js
const express = require("express");
const path = require("path");
const eventRoutes = require("./routes/eventRoutes");

const app = express();
const PORT = 3001;

// Parsing JSON bodies
app.use(express.json());

// Serving frontend static files from /public
app.use(express.static(path.join(__dirname, "public")));

// Mounting API routes under /api
app.use("/api", eventRoutes);

// Health / quick welcome
app.get("/health", (req, res) => {
  res.send("Event Registration API is healthy");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Frontend: http://localhost:${PORT}/`);
  console.log(`API base: http://localhost:${PORT}/api`);
});
