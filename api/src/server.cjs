// CommonJS version for cPanel Passenger
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const axios = require("axios");

// Load environment variables
dotenv.config();

// Import route modules & middleware
const eventsRoutes = require("./routes/events.routes.cjs");
const registrationsRoutes = require("./routes/registrations.routes.cjs");
const { errorHandler } = require("./middleware/errorHandler.cjs");

const app = express();

// Only enable verbose logging locally
if (process.env.NODE_ENV !== "production") {
  const morgan = require("morgan");
  app.use(morgan("dev"));
}

// Helmet and CORS are fine, they use almost no memory
app.use(require("helmet")());
app.use(require("cors")());

app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/events", eventsRoutes);
app.use("/api/registrations", registrationsRoutes);

// Optional: Weather proxy for Open-Meteo (no API key)
app.get("/api/weather", async (req, res, next) => {
  try {
    const { latitude, longitude } = req.query;
    if (!latitude || !longitude) {
      return res
        .status(400)
        .json({ message: "latitude and longitude required" });
    }

    const url = "https://api.open-meteo.com/v1/forecast";
    const { data } = await axios.get(url, {
      params: {
        latitude,
        longitude,
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "Australia/Sydney",
      },
    });
    res.json(data);
  } catch (e) {
    next(e);
  }
});

// 404
app.use((req, res) =>
  res.status(404).json({ error: true, message: "Not Found" })
);

// Error handler
app.use(errorHandler);

// Use Passenger’s dynamic port mapping
const port = 2222 || 0;
app.listen(port, "127.0.0.1", () => {
  console.log(`✅ API running internally on port ${port}`);
});