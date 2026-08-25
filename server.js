// ===============================
// Import Required Packages
// ===============================
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const registrationRoutes = require("./routes/registrationRoutes");
const adminRoutes = require("./routes/adminRoutes");
const eventRoutes = require("./routes/eventRoutes");
const messengerRoutes = require("./routes/messengerRoutes");



// ===============================
// Import Database
// ===============================
const connectDB = require("./config/database");

// ===============================
// Initialize Express App
// ===============================
const app = express();

// ===============================
// Middleware
// ===============================
const allowedOrigins = process.env.FRONTEND_ORIGIN
    ? process.env.FRONTEND_ORIGIN.split(",").map(origin => origin.trim()).filter(Boolean)
    : true;

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use("/api", registrationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/messenger", messengerRoutes);

// ===============================
// Connect Database
// ===============================
connectDB();

// ===============================
// Test Route
// ===============================
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "IUCEE Backend is Running 🚀"
    });
});


// ===============================
// Start Server
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});