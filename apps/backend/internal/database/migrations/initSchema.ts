// internal/database/migrations/initSchema.ts
import pool from '../db.js';

async function runMigrations() {
  console.log('🏗️ Running database migrations...');

  const createCredentialsTable = `
    CREATE TABLE IF NOT EXISTS credentials (
      aadhaar VARCHAR(12) PRIMARY KEY,
      nationality VARCHAR(255) NOT NULL,
      address VARCHAR(255) NOT NULL,
      student_status BOOLEAN NOT NULL,
      issuer VARCHAR(255) NOT NULL,
      expected_commitment VARCHAR(255) NOT NULL,
      issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createChallengesTable = `
    CREATE TABLE IF NOT EXISTS challenges (
      id SERIAL PRIMARY KEY,
      challenge VARCHAR(255) UNIQUE NOT NULL,
      used BOOLEAN DEFAULT FALSE,
      verified_at TIMESTAMP
    );
  `;

  try {
    await pool.query(createCredentialsTable);
    await pool.query(createChallengesTable);
    console.log('✅ Database schema created successfully.');
  } catch (err) {
    console.error('❌ Error running migrations:', err);
  } finally {
    await pool.end();
    console.log('🧩 Database connection closed.');
  }
}

runMigrations();
