// ===============================
// Import Required Packages
// ===============================
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const registrationRoutes = require("./routes/registrationRoutes");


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
app.use(cors());
app.use(express.json());
app.use("/api", registrationRoutes);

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