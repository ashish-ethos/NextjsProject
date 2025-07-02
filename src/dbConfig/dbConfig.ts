import { connect } from "http2";
import mongoose from "mongoose";

export async function connectToDatabase() {
    try {
        if (mongoose.connection.readyState >= 1) {
            return;
        }
        await mongoose.connect(process.env.MONGO_URL!);
        const connection = mongoose.connection;
        connection.on("error", (err) => {
            console.error("MongoDB connection error:", err);
        }
        );
        connection.on('connected', () => {
            console.log("MongoDB connected successfully");  
        }
        );
        
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}