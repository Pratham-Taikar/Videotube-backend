import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


export const connectDB = async()=>{
    try {
        const databaseName = process.env.DB_NAME || DB_NAME;
        const mongoUri = process.env.MONGODB_URI;

        if (!mongoUri) {
            throw new Error("MONGODB_URI is not defined");
        }

        const connectionString = mongoUri.endsWith("/") ? `${mongoUri}${databaseName}` : `${mongoUri}/${databaseName}`;
        const connectionInstense = await mongoose.connect(connectionString);
        console.log("The Server is running on HOST ::", connectionInstense.connection.host);

    } catch (error) {
        console.log("MongoDB connnection FAILED, due to ", error);
        throw(error);
    }
}