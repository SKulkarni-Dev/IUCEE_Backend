const Registration = require("../models/Registration");
const sendConfirmationEmail = require("../utils/emailService");
const registerUser = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phoneNumber,
            areaOfInterest
        } = req.body;

        // Check if email already exists
        const existingUser = await Registration.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "This email is already registered."
            });
        }

        // Create new registration
        const registration = new Registration({
            fullName,
            email,
            phoneNumber,
            areaOfInterest
        });

       await registration.save();

try {
    await sendConfirmationEmail(
        fullName,
        email,
        areaOfInterest
    );
    console.log("✅ Email sent successfully");
} catch (err) {
    console.error("❌ Email Error:", err);
}

return res.status(201).json({
    success: true,
    message: "Registration Successful!"
});
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

module.exports = {
    registerUser
};