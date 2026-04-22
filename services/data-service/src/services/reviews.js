// Database access for storing review events consumed from Kafka.
const { pool } = require('../db/pool');

// Insert one review event into PostgreSQL inside a transaction.
async function handleIncomingReview(payload) {
  const restaurantName = payload?.restaurant?.name?.trim();
  const city = payload?.restaurant?.city?.trim();
  const userName = payload?.review?.user_name?.trim();
  const rating = Number(payload?.review?.rating);
  const comment = payload?.review?.comment ? String(payload.review.comment).trim() : null;
  const createdAt = payload?.created_at ? new Date(payload.created_at) : new Date();

  if (!restaurantName || !city || !userName || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error('Invalid review event payload');
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Create the restaurant once, or reuse the existing row when it is already known.
    const restaurantResult = await client.query(
      `
        INSERT INTO restaurants (name, city)
        VALUES ($1, $2)
        ON CONFLICT (name, city)
        DO UPDATE SET name = EXCLUDED.name
        RETURNING id, name, city
      `,
      [restaurantName, city],
    );

    const restaurantId = restaurantResult.rows[0].id;

    const reviewResult = await client.query(
      `
        INSERT INTO reviews (restaurant_id, user_name, rating, comment, created_at)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id
      `,
      [restaurantId, userName, rating, comment, createdAt],
    );

    await client.query('COMMIT');

    console.log(
      `[data-service] Consumed event ${payload.event_id || 'n/a'} and inserted review ${reviewResult.rows[0].id}`,
    );
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  handleIncomingReview,
};