const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
{
    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    phoneNumber: {
        type: String,
        required: true
    },

    areaOfInterest: {
        type: String,
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Registration", registrationSchema);