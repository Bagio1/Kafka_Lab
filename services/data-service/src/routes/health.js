// Health endpoint used to verify DB connectivity.
const { pool } = require('../db/pool');

// Register a health check that also verifies PostgreSQL access.
function registerHealthRoute(app) {
  app.get('/health', async (req, res) => {
    try {
      await pool.query('SELECT 1');
      res.json({ status: 'ok', service: 'data-service' });
    } catch (error) {
      res.status(500).json({ status: 'error', service: 'data-service', error: error.message });
    }
  });
}

module.exports = {
  registerHealthRoute,
};