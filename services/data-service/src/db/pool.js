// PostgreSQL connection pool for all queries in the data service.
const { Pool } = require('pg');

// Database connection settings loaded from the environment.
const { PGHOST, PGPORT, PGDATABASE, PGUSER, PGPASSWORD } = require('../config');
const { sleep } = require('../utils/sleep');

const pool = new Pool({
  host: PGHOST,
  port: PGPORT,
  database: PGDATABASE,
  user: PGUSER,
  password: PGPASSWORD,
});

// Wait until PostgreSQL starts accepting queries before booting the service.
async function waitForDatabase(maxAttempts = 20) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await pool.query('SELECT 1');
      console.log('[data-service] PostgreSQL connection established');
      return;
    } catch (error) {
      console.error(`[data-service] PostgreSQL connection attempt ${attempt} failed: ${error.message}`);
      if (attempt === maxAttempts) {
        throw error;
      }
      await sleep(3000);
    }
  }
}

// Close the pool on shutdown so the process can exit cleanly.
async function closePool() {
  await pool.end();
}

module.exports = {
  pool,
  waitForDatabase,
  closePool,
};