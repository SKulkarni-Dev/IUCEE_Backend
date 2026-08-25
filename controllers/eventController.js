const Event = require("../models/Event");

// Create Event
exports.createEvent = async (req, res) => {
    try {

        const event = await Event.create(req.body);

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            event
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

// Get All Events
exports.getEvents = async (req, res) => {

    try {

        const events = await Event.find().sort({ date: 1 });

        res.json(events);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// Get Single Event
exports.getEvent = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.json(event);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Update Event
exports.updateEvent = async (req, res) => {

    try {

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        res.json({
            success: true,
            message: "Event updated",
            event
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// Delete Event
exports.deleteEvent = async (req, res) => {

    try {

        await Event.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Event deleted"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};