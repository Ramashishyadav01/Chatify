

import mongoose from "mongoose";
import "dotenv/config"; // 👈 Step 1: Force load .env here

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI;

    if (!connStr) {
      throw new Error("MONGO_URI is not defined in .env file");
    }

    const conn = await mongoose.connect(connStr);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    if (error.message.includes("ENOTFOUND") || error.message.includes("querySrv")) {
      console.log("\n💡 Troubleshooting MongoDB Atlas / DNS Error:");
      console.log(" 1. Check if your MongoDB Atlas cluster is active (free tier M0 clusters pause after inactivity).");
      console.log(" 2. Verify that your MONGO_URI in .env matches your Atlas connection string.");
      console.log(" 3. To run locally, set MONGO_URI=mongodb://127.0.0.1:27017/chatify in .env\n");
    }
    process.exit(1);
  }
};