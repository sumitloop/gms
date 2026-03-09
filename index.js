import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";

import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

/* -------------------- MIDDLEWARE -------------------- */

// parse json body
app.use(express.json());

// parse urlencoded data
app.use(express.urlencoded({ extended: true }));

// enable cors
app.use(cors());

// logging middleware
app.use(morgan("dev"));

/* -------------------- HEALTH CHECK -------------------- */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Gallery Management API running"
  });
});

/* -------------------- ROUTES -------------------- */

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/galleries", galleryRoutes);
app.use("/api/images", imageRoutes);

/* -------------------- 404 HANDLER -------------------- */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

/* -------------------- GLOBAL ERROR HANDLER -------------------- */

app.use(errorHandler);

export default app;