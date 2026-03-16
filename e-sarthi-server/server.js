const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ================= MIDDLEWARE =================
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ⭐ VERY IMPORTANT — handle preflight
app.options(/.*/, cors());


app.use(express.json());

// Serve uploaded files (certificates)
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ================= ROUTES =================

// Auth routes (register / login)
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Expert routes (expert profile + document upload)
const expertRoutes = require("./routes/expertRoutes");
app.use("/api/expert", expertRoutes);

// Admin routes (verify experts)
const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

// Appointment routes (booking + payment + roomId)
const appointmentRoutes = require("./routes/appointmentRoutes");
app.use("/api/appointments", appointmentRoutes);

// ================= TEST PROTECTED ROUTE =================
const { protect } = require("./middleware/authMiddleware");

app.get("/api/protected", protect, (req, res) => {
  res.status(200).json({
    message: "Protected route accessed successfully",
    user: req.user,
  });
});

// ================= ROOT ROUTE =================
app.get("/", (req, res) => {
  res.send("E-SAARTHI Backend Running 🚀");
});

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
