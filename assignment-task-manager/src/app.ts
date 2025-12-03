import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
// import cors from "cors";
import "reflect-metadata"; // Required for tsyringe
import "./di-container"; // Import dependency injection container
import taskRoutes from "./routes/taskRoutes";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
// app.use(cors());

// Routes
app.use("/api/tasks", taskRoutes);

// Database Connection
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

export default app;
