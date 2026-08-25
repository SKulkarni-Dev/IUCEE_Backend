const express = require("express");
const router = express.Router();

const {
    loginAdmin,
    verifyAdmin
} = require("../controllers/adminController");

const {
    verifyToken
} = require("../middleware/authMiddleware");

router.post("/login", loginAdmin);
router.get("/verify", verifyToken, verifyAdmin);
module.exports = router;