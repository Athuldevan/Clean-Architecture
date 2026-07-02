import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import taskRouter from "../src/routes/task.route.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use("/tasks", taskRouter);

const dbUrl = process.env.MONGO_URI as string;

if (!dbUrl) {
  console.error("MONGO_URI not defined in environment variables.");
}
mongoose
  .connect(dbUrl)
  .then(async () => {
    console.info("Connected to MongoDB!");
  })
  .catch(() => {
    console.error("Failed to connect!");
  });

export default app;