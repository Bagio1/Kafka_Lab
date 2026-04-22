// Query helpers and PostgreSQL pool for review search requests.
const { pool } = require('../db/pool');
const { addCondition } = require('../utils/query');

// Register the filtered review search endpoint.
function registerSearchRoutes(app) {
  app.get('/search/reviews', async (req, res) => {
    try {
      const values = [];
      const conditions = [];

      addCondition(conditions, values, 'r.city ILIKE', req.query.city, (value) => `%${String(value).trim()}%`);
      addCondition(
        conditions,
        values,
        'r.name ILIKE',
        req.query.restaurant_name,
        (value) => `%${String(value).trim()}%`,
      );

      if (req.query.min_rating !== undefined && req.query.min_rating !== '') {
        const minRating = Number(req.query.min_rating);
        if (!Number.isFinite(minRating)) {
          return res.status(400).json({ error: 'min_rating must be a number' });
        }
        values.push(minRating);
        conditions.push(`rv.rating >= $${values.length}`);
      }

      addCondition(conditions, values, 'rv.created_at >=', req.query.from, (value) => new Date(value));
      addCondition(conditions, values, 'rv.created_at <=', req.query.to, (value) => new Date(value));

      const sql = `
        SELECT
          rv.id AS review_id,
          r.id AS restaurant_id,
          r.name AS restaurant_name,
          r.city,
          rv.user_name,
          rv.rating,
          rv.comment,
          rv.created_at
        FROM reviews rv
        JOIN restaurants r ON r.id = rv.restaurant_id
        ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
        ORDER BY rv.created_at DESC
        LIMIT 100
      `;

      const result = await pool.query(sql, values);
      res.json(result.rows);
    } catch (error) {
      console.error(`[data-service] Search failed: ${error.message}`);
      res.status(500).json({ error: 'Failed to search reviews' });
    }
  });
}

module.exports = {
  registerSearchRoutes,
};