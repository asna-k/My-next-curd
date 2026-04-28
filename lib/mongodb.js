import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI; // ✅ correct

export async function connectDB() {
    if (mongoose.connection.readyState >= 1) return;

    if (!MONGO_URI) {
        throw new Error("❌ MONGODB_URI is not defined");
    }

    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB Connected ✅");
    } catch (err) {
        console.log("DB Error:", err);
    }
}