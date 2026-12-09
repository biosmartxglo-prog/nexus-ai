import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({
  origin: "https://biosmartxglo-prog.github.io"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    project: "NEXUS-AI",
    status: "Backend is running",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "NEXUS-AI API"
  });
});

const PORT = process.env.PORT || 3000;
// NEXUS-AI Security Analysis API

app.post("/api/security/analyze", (req, res) => {
  const { deviceName, securityReport } = req.body;

  if (!deviceName || !securityReport) {
    return res.status(400).json({
      success: false,
      message: "Device name and security report are required"
    });
  }

  res.json({
    success: true,
    project: "NEXUS-AI",
    device: deviceName,
    analysis: {
      status: "Received",
      message: "Security report received for demonstration.",
      recommendation: "Review the report with an authorized security professional."
    }
  });
});
// NEXUS-AI Demo Device Registry

let devices = [];

app.get("/api/devices", (req, res) => {
  res.json({
    success: true,
    total: devices.length,
    devices
  });
});

app.post("/api/devices", (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({
      success: false,
      message: "Device name is required"
    });
  }

  const device = {
    id: Date.now(),
    name: name.trim(),
    status: "Registered",
    type: "Demo Device"
  };

  devices.push(device);

  res.status(201).json({
    success: true,
    message: "Device registered successfully",
    device
  });
});
app.listen(PORT, () => {// NEXUS-AI Admin API

app.get("/api/admin/overview", (req, res) => {

  const adminKey = process.env.ADMIN_API_KEY;
  const providedKey = req.headers["x-admin-key"];

  if (!adminKey) {
    return res.status(503).json({
      success: false,
      message: "Admin authentication is not configured"
    });
  }

  if (!providedKey || providedKey !== adminKey) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access"
    });
  }

  res.json({
    success: true,
    project: "NEXUS-AI",
    dashboard: {
      systemStatus: "Online",
      totalDemoDevices: devices.length,
      backend: "Active",
      apiVersion: "1.0.0"
    }
  });

});
  console.log(`NEXUS-AI server running on port ${PORT}`);
});
