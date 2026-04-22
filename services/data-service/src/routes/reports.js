// Query helpers and PostgreSQL pool for aggregated report endpoints.
const { pool } = require('../db/pool');
const { addCondition, parseLimit } = require('../utils/query');

// Register all report endpoints that aggregate review data.
function registerReportRoutes(app) {
  app.get('/reports/top-restaurants-by-rating', async (req, res) => {
    try {
      const values = [];
      const conditions = [];
      addCondition(conditions, values, 'r.city ILIKE', req.query.city, (value) => `%${String(value).trim()}%`);

      values.push(parseLimit(req.query.limit, 10));

      const sql = `
        SELECT
          r.id AS restaurant_id,
          r.name AS restaurant_name,
          r.city,
          ROUND(AVG(rv.rating)::numeric, 2) AS avg_rating,
          COUNT(rv.id)::int AS review_count
        FROM restaurants r
        JOIN reviews rv ON rv.restaurant_id = r.id
        ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
        GROUP BY r.id, r.name, r.city
        ORDER BY AVG(rv.rating) DESC, COUNT(rv.id) DESC, r.name ASC
        LIMIT $${values.length}
      `;

      const result = await pool.query(sql, values);
      res.json(result.rows);
    } catch (error) {
      console.error(`[data-service] Top restaurants report failed: ${error.message}`);
      res.status(500).json({ error: 'Failed to build top restaurants report' });
    }
  });

  app.get('/reports/reviews-per-day', async (req, res) => {
    try {
      const values = [];
      const conditions = [];

      addCondition(conditions, values, 'r.city ILIKE', req.query.city, (value) => `%${String(value).trim()}%`);
      addCondition(conditions, values, 'rv.created_at >=', req.query.from, (value) => new Date(value));
      addCondition(conditions, values, 'rv.created_at <=', req.query.to, (value) => new Date(value));

      const sql = `
        SELECT
          DATE(rv.created_at) AS day,
          COUNT(rv.id)::int AS review_count
        FROM reviews rv
        JOIN restaurants r ON r.id = rv.restaurant_id
        ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
        GROUP BY DATE(rv.created_at)
        ORDER BY day ASC
      `;

      const result = await pool.query(sql, values);
      res.json(result.rows);
    } catch (error) {
      console.error(`[data-service] Reviews per day report failed: ${error.message}`);
      res.status(500).json({ error: 'Failed to build reviews per day report' });
    }
  });

  app.get('/reports/most-reviewed-restaurants', async (req, res) => {
    try {
      const values = [];
      const conditions = [];
      addCondition(conditions, values, 'r.city ILIKE', req.query.city, (value) => `%${String(value).trim()}%`);

      values.push(parseLimit(req.query.limit, 10));

      const sql = `
        SELECT
          r.id AS restaurant_id,
          r.name AS restaurant_name,
          r.city,
          COUNT(rv.id)::int AS review_count,
          ROUND(AVG(rv.rating)::numeric, 2) AS avg_rating
        FROM restaurants r
        JOIN reviews rv ON rv.restaurant_id = r.id
        ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
        GROUP BY r.id, r.name, r.city
        ORDER BY COUNT(rv.id) DESC, AVG(rv.rating) DESC, r.name ASC
        LIMIT $${values.length}
      `;

      const result = await pool.query(sql, values);
      res.json(result.rows);
    } catch (error) {
      console.error(`[data-service] Most reviewed report failed: ${error.message}`);
      res.status(500).json({ error: 'Failed to build most reviewed restaurants report' });
    }
  });
}

module.exports = {
  registerReportRoutes,
};