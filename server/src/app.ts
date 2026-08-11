import express from "express";
import cors from "cors";
import leadRoutes from "./routes/leadRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/leads", leadRoutes);

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "Server running 🚀",
  });
});

export default app;