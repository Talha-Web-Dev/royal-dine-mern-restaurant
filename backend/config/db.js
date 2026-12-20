
const mongoose = require("mongoose");

let connectionPromise = null;

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not set.");
  }

  // Reuse an existing connection
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Reuse an ongoing connection attempt
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGODB_URI)
      .then((connection) => {
        console.log(
          `MongoDB Connected: ${connection.connection.host}`
        );

        return connection;
      })
      .catch((error) => {
        connectionPromise = null;
        console.error("MongoDB Connection Error:", error.message);
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
