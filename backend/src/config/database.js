const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");
    console.log("📍 URI exists:", !!process.env.MONGODB_URI);

    const connection = await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB Connected Successfully!");
    console.log(`📦 Database: ${connection.connection.name}`);
    console.log(`🖥️ Host: ${connection.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error");
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDatabase;