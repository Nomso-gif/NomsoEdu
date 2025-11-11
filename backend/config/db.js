import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("📡 MONGO_URI from env:", process.env.MONGO_URI); // 👈 Debug line
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in environment variables");
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDb connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
