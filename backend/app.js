import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { seedIfEmpty } from "./seed/seedData.js";
import authRoutes from "./routes/authRoutes.js";
import therapistRoutes from "./routes/therapistRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import supportRoutes from "./routes/supportRoutes.js";

dotenv.config();

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
  "https://unfazedweb.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173"
].filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

let seeded = false;
export async function ensureReady() {
  await connectDB();
  if (!seeded) {
    await seedIfEmpty();
    seeded = true;
  }
}

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "Unfazed Therapy Hub API" });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Unfazed Therapy Hub API" });
});

app.use("/api", async (req, res, next) => {
  if (req.path === "/health") return next();
  try {
    await ensureReady();
    next();
  } catch (err) {
    console.error("Database readiness error:", err.message);
    res.status(503).json({ ok: false, error: "Database temporarily unavailable. Please try again." });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/therapists", therapistRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api", supportRoutes);

app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ ok: false, error: "Internal server error." });
});

export default app;
