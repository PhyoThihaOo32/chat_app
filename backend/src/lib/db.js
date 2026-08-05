import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected to", conn.connection.name);
  } catch (error) {
    console.error("Error connection to db");
    process.exit(1); // 1 status code mean fail/ 0 success
  }
};
