import app from "./app.js";
import cloudinary from "cloudinary";
import dotenv from "dotenv";
import mongoose from "mongoose";

// Load .env from backend root
dotenv.config();

const {
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
  PORT,
  MONGO_URI,
} = process.env;

// ===== Cloudinary Setup =====
if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  throw new Error(
    "Please define CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in your .env"
  );
}

cloudinary.v2.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

// ===== MongoDB Connection =====
if (!MONGO_URI) {
  throw new Error("Please define MONGO_URI in your .env");
}

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

connectDB();

// ===== Start Server =====
const port = PORT || 4000;

app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
