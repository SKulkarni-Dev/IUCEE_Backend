const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
{
    eventName: {
        type: String,
        required: true,
        trim: true
    },

    subtitle: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        default: ""
    },

    date: {
        type: Date,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    registrationDeadline: {
        type: Date
    },

    teamSize: {
        type: String,
        default: ""
    },

    contactEmail: {
        type: String,
        required: true
    },

    poster: {
        type: String,
        default: ""
    },

    registrationOpen: {
        type: Boolean,
        default: true
    },

    published: {
        type: Boolean,
        default: false
    },

    registrationCount: {
        type: Number,
        default: 0
    }

},
{
    timestamps: true
});

module.exports = mongoose.model("Event", eventSchema);