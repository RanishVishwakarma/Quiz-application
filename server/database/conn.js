import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.ATLAS_URI) {
      throw new Error("ATLAS_URI is missing in .env");
    }

    await mongoose.connect(process.env.ATLAS_URI);
    console.log("Database Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
