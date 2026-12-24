const mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose and target the CampusComplaintDB database.
 */
const connectDB = async () => {
  const mongoUri =
    process.env.MONGODB_URI || 'mongodb://localhost:27017/CampusComplaintDB';

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: 'CampusComplaintDB',
    });
    console.log(
      `MongoDB connected: ${conn.connection.host} (Database: ${conn.connection.name})`
    );
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
