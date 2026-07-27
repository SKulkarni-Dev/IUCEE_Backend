const express = require("express");
const router = express.Router();

const { registerUser } = require("../controllers/registrationController");  
const validateRegistration = require("../middleware/validation");

router.post(
    "/register",
    validateRegistration,
    registerUser
);

module.exports = router;