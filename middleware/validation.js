const validateRegistration = (req, res, next) => {

    const {
        fullName,
        email,
        phoneNumber,
        areaOfInterest
    } = req.body;

    if (
        !fullName ||
        !email ||
        !phoneNumber ||
        !areaOfInterest
    ) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields."
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address."
        });
    }

    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phoneNumber)) {
        return res.status(400).json({
            success: false,
            message: "Phone number must be exactly 10 digits."
        });
    }

    next();
};

module.exports = validateRegistration;