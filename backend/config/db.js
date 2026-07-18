/**
 * ============================================================
 * config/db.js — MongoDB Database Connection
 * ============================================================
 *
 * WHAT: Connects the Express backend to MongoDB using Mongoose.
 *
 * WHY:  All user accounts and goals are stored in MongoDB.
 *       This file isolates connection logic so server.js stays clean.
 *
 * HOW:  Reads MONGO_URI from .env, calls mongoose.connect(),
 *       and logs success or failure. server.js imports and runs
 *       connectDB() once when the app starts.
 *
 * CONNECTS TO:
 *   - .env          → MONGO_URI
 *   - server.js     → calls connectDB() on startup
 *   - models/*.js   → Mongoose schemas use the same connection
 * ============================================================
 */

import mongoose from 'mongoose';

/**
 * connectDB — Establishes connection to MongoDB.
 *
//  * @returns {Promise<void>}
 *
 * Steps:
 * 1. Read connection string from environment variables
 * 2. Attempt to connect with mongoose.connect()
 * 3. Log result or exit process on fatal connection error
 */
const connectDB = async () => {
  try {
    // mongoose.connect() returns a connection object when successful
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If we cannot reach the database, the API cannot work — stop the server
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
