const mongoose = require("mongoose");

// This function connects our backend to MongoDB Atlas
const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise, so we await it
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit the process with failure if DB connection fails
    process.exit(1);
  }
};

module.exports = connectDB;
