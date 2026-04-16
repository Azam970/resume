import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("✅ Database connected successfully");
    });

    let mongodbURI = process.env.MONGODB_URI;

    if (!mongodbURI) {
      throw new Error("❌ MONGODB_URI environment variable not set");
    }

    // Remove trailing slash if exists
    if (mongodbURI.endsWith('/')) {
      mongodbURI = mongodbURI.slice(0, -1);
    }

    // Connect to DB
    await mongoose.connect(mongodbURI, {
      dbName: "resume", // your database name
      serverSelectionTimeoutMS: 30000, // 30 sec timeout (fix for timeout issue)
    });

    console.log("🚀 Server has connected to MongoDB");

  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
  }
};

export default connectDB;