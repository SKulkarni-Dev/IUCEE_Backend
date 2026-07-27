const Registration = require("../models/Registration");

const registerUser = async (req, res) => {
    try {

        const {
            fullName,
            email,
            phoneNumber,
            areaOfInterest
        } = req.body;

        const registration = new Registration({
            fullName,
            email,
            phoneNumber,
            areaOfInterest
        });

        await registration.save();

        res.status(201).json({
            success: true,
            message: "Registration Successful!"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

module.exports = {
    registerUser
};