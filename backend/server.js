const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");
const {
  startDeadlineReminderScheduler
} = require("./deadlineReminderScheduler");

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
  })
);

app.use(express.json());
const geminiRoutes = require("./routes/geminiRoutes");
app.use("/api/ai", geminiRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
const schemeRoutes = require("./routes/schemeRoutes");
app.use("/api/schemes", schemeRoutes);
// Leadership & Government Schemes Routes
const leadershipSchemeRoutes = require("./routes/leadershipSchemeRoutes");
app.use("/api/leadership-schemes", leadershipSchemeRoutes);

// Application Tracker Routes
const applicationRoutes = require("./routes/applicationRoutes");
app.use("/api/applications", applicationRoutes);
// Notification Routes
const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Sahayak AI Backend is running successfully!"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "Healthy",
    project: "Sahayak AI"
  });
});

// Test Neon PostgreSQL connection
app.get("/api/db-check", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT NOW() AS database_time, current_database() AS database_name"
    );

    res.json({
      success: true,
      message: "Neon PostgreSQL connected successfully!",
      database: result.rows[0].database_name,
      time: result.rows[0].database_time
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed. Check backend configuration."
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Sahayak AI Backend running on port ${PORT}`);

  startDeadlineReminderScheduler();
});