const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Skip MongoDB connection if URI is not set or is a test environment
    if (!process.env.MONGODB_URI || process.env.SKIP_DB === 'true') {
      console.log('MongoDB connection skipped (SKIP_DB=true or MONGODB_URI not set)');
      return false;
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // These options are no longer needed in Mongoose 6+, but kept for clarity
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Server will continue without database connection');
    return false;
  }
};

module.exports = connectDB;
