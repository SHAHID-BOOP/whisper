import mongoose from "mongoose";

export const connectDB = async () => {


    try {
        const mongoUri = process.env.MOGODB_URI;
        if(!mongoUri) {
            throw new Error("MONGODB_URI environment variable is not defined");
        }

        await mongoose.connect(mongoUri);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("MongoDB connection error:", error);
        process.exit(1);
    }
}