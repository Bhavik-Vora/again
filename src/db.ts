import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  try {
    const dbURL = process.env.URL;

    if (!dbURL) {
      throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(dbURL);

    console.log("Database connected");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}