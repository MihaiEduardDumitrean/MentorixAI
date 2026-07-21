const mongoose = require("mongoose");

const connectDatabase = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI);

        console.log("✅ MongoDB Connected");
        console.log(`📦 Database: ${connection.connection.name}`);
        console.log(`🖥️ Host: ${connection.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB Connection Error");
        console.error(error.message);

        process.exit(1);
    }
};

module.exports = connectDatabase;