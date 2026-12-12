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
app.use(cors());
app.use(express.json());

// ===============================
// API Routes
// ===============================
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

const axios = require("axios");

// Certificate portal notifications. Keep the Brevo key server-side.
const certificateNoticeHits = new Map();
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

app.post("/api/certificate-notification", async (req, res) => {
    console.info("[certificate-notification] Request received", { origin: req.get("origin") || "none" });
    const allowedOrigin = "https://iucee-certificate-portal.onrender.com";
    if (req.get("origin") && req.get("origin") !== allowedOrigin) {
        return res.status(403).json({ success: false, message: "Origin not allowed." });
    }
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const recent = (certificateNoticeHits.get(ip) || []).filter((time) => now - time < 3600000);
    if (recent.length >= 10) return res.status(429).json({ success: false, message: "Too many requests. Please try again later." });

    const fullName = typeof req.body.fullName === "string" ? req.body.fullName.trim() : "";
    const usn = typeof req.body.usn === "string" ? req.body.usn.trim().toUpperCase() : "";
    if (fullName.length < 2 || fullName.length > 70 || !/^[\p{L}\p{M} .'-]+$/u.test(fullName)) {
        return res.status(400).json({ success: false, message: "Enter a valid full name." });
    }
    if (usn.length < 3 || usn.length > 30 || !/^[A-Z0-9-]+$/.test(usn)) {
        return res.status(400).json({ success: false, message: "Enter a valid USN." });
    }
    if (!process.env.BREVO_API_KEY) return res.status(503).json({ success: false, message: "Email service is not configured." });

    try {
        await axios.post("https://api.brevo.com/v3/smtp/email", {
            sender: { name: "IUCEE Student Chapter", email: "kletechiucee26@gmail.com" },
            to: [{ email: "sumanyukulkarni27@gmail.com", name: "IUCEE Certificate Admin" }],
            subject: "IUCEE certificate portal — member details submitted",
            htmlContent: `<div style="font-family:Arial,sans-serif;line-height:1.6">
                <h2>New IUCEE certificate request</h2>
                <p><b>Full name:</b> ${escapeHtml(fullName)}</p>
                <p><b>USN:</b> ${escapeHtml(usn)}</p>
                <p><b>Submitted:</b> ${new Date().toISOString()}</p>
            </div>`
        }, { headers: { "api-key": process.env.BREVO_API_KEY, "Content-Type": "application/json" }, timeout: 10000 });
        recent.push(now);
        certificateNoticeHits.set(ip, recent);
        console.info("[certificate-notification] Brevo accepted email", { messageId: arguments[0]?.messageId || "accepted" });
        return res.json({ success: true, message: "Details submitted." });
    } catch (error) {
        console.error("[certificate-notification] Brevo send failed:", { status: error.response?.status || null, data: error.response?.data || null, message: error.message });
        return res.status(502).json({ success: false, message: "Could not send the notification. Please try again." });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});