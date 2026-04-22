// Kafka consumer instance and review persistence logic.
const { consumer } = require('../kafka/consumer');
const { handleIncomingReview } = require('./reviews');

// Start consuming messages and persist each valid event into PostgreSQL.
async function startConsumerLoop() {
  await consumer.run({
    eachMessage: async ({ message }) => {
      const rawValue = message.value?.toString() || '{}';

      try {
        const payload = JSON.parse(rawValue);
        await handleIncomingReview(payload);
      } catch (error) {
        console.error(`[data-service] Failed to process Kafka message: ${error.message}`);
      }
    },
  });
}

module.exports = {
  startConsumerLoop,
};