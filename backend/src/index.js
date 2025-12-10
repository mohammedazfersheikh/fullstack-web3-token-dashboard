
import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import tokenRouter from "./routes/token.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Web3 Token Backend is running" });
});

app.use("/api/token", tokenRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Web3 Token API listening on port ${PORT}`);
});
