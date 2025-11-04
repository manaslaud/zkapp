import express from "express";
import dotenv from "dotenv";
import pool from "../internal/database/db.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("🚀 ZKP Backend is running and connected to PostgreSQL!");
});

// Function to test DB connection before starting the server
const checkDatabaseConnection = async (): Promise<boolean> => {
  try {
    const client = await pool.connect();
    await client.query("SELECT NOW()");
    client.release();
    console.log("✅ Verified PostgreSQL connection");
    return true;
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    return false;
  }
};

// Start server
const startServer = async () => {
  console.log("🔄 Checking database connection...");
  const isConnected = await checkDatabaseConnection();

  if (!isConnected) {
    console.error("❌ Cannot start server — database not reachable.");
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
};

startServer();
