// Review publishing needs a UUID for the Kafka event and the Kafka producer itself.
const crypto = require('crypto');

// Service configuration and request validation for review creation.
const { TOPIC } = require('../config');
const { producer } = require('../kafka/producer');
const { validateReviewPayload } = require('../utils/validation');

// Register the endpoint that accepts a review and turns it into a Kafka event.
function registerReviewRoutes(app) {
  app.post('/reviews', async (req, res) => {
    try {
      const validationError = validateReviewPayload(req.body);
      if (validationError) {
        return res.status(400).json({ error: validationError });
      }

      const event = {
        event_id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        restaurant: {
          name: req.body.restaurant.name.trim(),
          city: req.body.restaurant.city.trim(),
        },
        review: {
          user_name: req.body.review.user_name.trim(),
          rating: Number(req.body.review.rating),
          comment: req.body.review.comment ? String(req.body.review.comment).trim() : null,
        },
      };

      await producer.send({
        topic: TOPIC,
        messages: [
          {
            key: `${event.restaurant.name}:${event.restaurant.city}`,
            value: JSON.stringify(event),
          },
        ],
      });

      console.log(`[api-service] Produced event ${event.event_id} to ${TOPIC}`);
      return res.status(202).json({ event_id: event.event_id });
    } catch (error) {
      console.error(`[api-service] Failed to publish review: ${error.message}`);
      return res.status(500).json({ error: 'Failed to publish review event' });
    }
  });
}

module.exports = {
  registerReviewRoutes,
};