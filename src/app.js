const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const logger = require("./utils/logger");
const errorHandler = require("./middleware/errorMiddleware");
const authRoutes = require("./routes/authRoutes");
const deviceRoutes = require("./routes/deviceRoutes");
const energyRoutes = require("./routes/energyRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const reportRoutes = require("./routes/reportRoutes");
const maintenanceRoutes = require("./routes/maintenaceRoutes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

// Health check route
app.get("/", (req, res) => {
  res.json({ message: "Smart Energy Backend API is running" });
});

// Routes will be added here later
app.use("/api/auth", authRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/energy", energyRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/maintenance", maintenanceRoutes);

app.use(errorHandler);

module.exports = app;




