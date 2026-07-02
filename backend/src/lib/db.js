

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
    process.exit(1);
  }
};