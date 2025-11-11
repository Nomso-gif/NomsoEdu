import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";

// ---------------------------
// Fix for __dirname in ES modules
// ---------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---------------------------
// Load environment variables
// ---------------------------
dotenv.config({ path: path.resolve(__dirname, ".env") });

// Debug: check env values
console.log("✅ Loaded ENV file from:", path.resolve(__dirname, ".env"));
console.log("📌 PORT:", process.env.PORT);
console.log("📌 JWT_SECRET exists:", !!process.env.JWT_SECRET);
console.log("📌 MONGO_URI:", process.env.MONGO_URI);

// ---------------------------
// Connect to MongoDB
// ---------------------------
connectDB();

const app = express();

// ---------------------------
// Middleware
// ---------------------------

// CORS: allow all origins in development
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Body parser
app.use(express.json());

// ---------------------------
// API Routes
// ---------------------------
import courseRoutes from "./routes/courseRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";

app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/users", userRoutes);
app.use("/api/stats", statsRoutes);

// ---------------------------
// Test Routes
// ---------------------------
app.get("/", (req, res) => res.send("Welcome to NomsoEdu API 🚀"));
app.get("/api/hello", (req, res) =>
  res.json({ message: "Hello from Express backend 👋" })
);

// ---------------------------
// Global Error Handler
// ---------------------------
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

// ---------------------------
// Start Server
// ---------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
