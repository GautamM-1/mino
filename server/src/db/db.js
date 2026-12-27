import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

// Reuse the connection and in-flight promise across warm serverless invocations.
const globalCache = globalThis.__mongooseCache || {
  conn: null,
  promise: null,
};
globalThis.__mongooseCache = globalCache;

const connectDB = async () => {
  if (globalCache.conn && mongoose.connection.readyState === 1) {
    return globalCache.conn;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not defined");
  }

  if (!globalCache.promise) {
    globalCache.promise = mongoose
      .connect(process.env.MONGODB_URI, {
        dbName: DB_NAME,
        serverSelectionTimeoutMS: 5000,
      })
      .then((connectionInstance) => {
        console.log(
          `\nMongoDB connected successfully at Host: ${connectionInstance.connection.host}`
        );
        return connectionInstance;
      })
      .catch((error) => {
        globalCache.promise = null;
        console.error("MongoDB connection failed", error);
        throw error;
      });
  }

  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
};

export default connectDB;
