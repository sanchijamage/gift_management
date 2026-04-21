const mongoose = require('mongoose');

const sanitizeDbName = (name) => {
  if (!name) return null;

  // MongoDB database names have restrictions (no spaces, no dots, etc.).
  // This keeps it beginner-friendly: we auto-fix common mistakes from .env.
  const sanitized = String(name)
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9_-]/g, '');

  return sanitized || null;
};

const connectDB = async () => {
  try {
    const rawDbName = process.env.MONGO_DB_NAME;
    const dbName = sanitizeDbName(rawDbName) || 'giftshop';

    if (rawDbName && dbName !== rawDbName) {
      console.warn(
        `Warning: MONGO_DB_NAME "${rawDbName}" is not valid. Using "${dbName}" instead.`
      );
    }

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

