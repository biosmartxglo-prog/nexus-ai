import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase environment variables are missing.");
}

const supabase = createClient(supabaseUrl, supabaseKey);

app.use(helmet());

app.use(cors({
  origin: "https://biosmartxglo-prog.github.io"
}));

app.use(express.json({ limit: "10kb" }));

// HOME
app.get("/", (req, res) => {
  res.json({
    project: "NEXUS-AI",
    status: "Backend is running",
    version: "1.0.0"
  });
});

// API HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "NEXUS-AI API"
  });
});

// SECURITY ANALYSIS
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
      message: "Security report received for demonstration."
    }
  });
});

// GET DEVICES FROM SUPABASE
app.get("/api/devices", async (req, res) => {
  const { data, error } = await supabase
    .from("devices")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({
      success: false,
      message: "Could not retrieve devices"
    });
  }

  res.json({
    success: true,
    total: data.length,
    devices: data
  });
});

// REGISTER A DEMO DEVICE
app.post("/api/devices", async (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Device name is required"
    });
  }

  const { data, error } = await supabase
    .from("devices")
    .insert({
      device_name: name.trim(),
      device_type: "Demo Device",
      status: "Registered"
    })
    .select()
    .single();

  if (error) {
    return res.status(500).json({
      success: false,
      message: "Device registration failed"
    });
  }

  res.status(201).json({
    success: true,
    message: "Demo device registered successfully",
    device: data
  });
});

// ADMIN OVERVIEW
app.get("/api/admin/overview", async (req, res) => {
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

  const { count, error } = await supabase
    .from("devices")
    .select("*", { count: "exact", head: true });

  if (error) {
    return res.status(500).json({
      success: false,
      message: "Could not retrieve dashboard information"
    });
  }

  res.json({
    success: true,
    project: "NEXUS-AI",
    dashboard: {
      systemStatus: "Online",
      totalDemoDevices: count,
      backend: "Active",
      database: "Connected",
      apiVersion: "1.0.0"
    }
  });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`NEXUS-AI server running on port ${PORT}`);
});
