import mongoose from "mongoose";

let isConnected = false;

const connectDb = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(
      "mongodb+srv://rajkumar45burail:bharat%402003@cluster0.m74pjfv.mongodb.net/blog-app"
    );
    isConnected = true;
    console.log("Database Connected");
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDb;