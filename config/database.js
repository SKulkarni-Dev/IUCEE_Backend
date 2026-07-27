const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");
        console.log(
            process.env.MONGO_URI.replace(/:[^:@]+@/, ":********@")
        );

        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ MongoDB Connected Successfully");
    } catch (error) {
        console.error("❌ Database Connection Failed");
        console.error(error);   // Print the full error
        process.exit(1);
    }
};

module.exports = connectDB;