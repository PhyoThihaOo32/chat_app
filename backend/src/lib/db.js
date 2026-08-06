import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV.MONGO_URI);
    console.log("db connected to", conn.connection.name);
  } catch (error) {
    console.error("Error connection to db", error.message);
    process.exit(1); // 1 status code mean fail/ 0 success
  }
};
