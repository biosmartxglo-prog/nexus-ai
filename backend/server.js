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

app.listen(PORT, () => {
  console.log(`NEXUS-AI server running on port ${PORT}`);
});
