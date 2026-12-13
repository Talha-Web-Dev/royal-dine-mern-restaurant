
const mongoose = require("mongoose");

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not set in the backend environment.");
  }

  try {
    const connection = await mongoose.connect(
      process.env.MONGODB_URI
    );

    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );
  } catch (error) {
    const isDnsError = ["ESERVFAIL", "ENOTFOUND", "ECONNREFUSED", "ETIMEOUT"].includes(error.code);
    const message = isDnsError
      ? `MongoDB DNS lookup failed (${error.code}). Check the Atlas hostname, cluster status, and the DNS/network configured for this machine.`
      : `MongoDB connection failed: ${error.message}`;

    console.error(message);
    throw error;
  }
};

module.exports = connectDB;
