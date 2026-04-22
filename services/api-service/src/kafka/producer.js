// Kafka client dependencies for producing review events.
const { Kafka, logLevel } = require('kafkajs');

// Local configuration for the producer connection.
const { KAFKA_BROKERS } = require('../config');
const { sleep } = require('../utils/sleep');

// Shared Kafka producer instance used by the review route.
const kafka = new Kafka({
  clientId: 'api-service',
  brokers: KAFKA_BROKERS,
  logLevel: logLevel.NOTHING,
});

const producer = kafka.producer();

// Connect to Kafka and retry while the broker container is still starting.
async function connectProducerWithRetry(maxAttempts = 20) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await producer.connect();
      console.log('[api-service] Kafka producer connected');
      return;
    } catch (error) {
      console.error(`[api-service] Kafka connection attempt ${attempt} failed: ${error.message}`);
      if (attempt === maxAttempts) {
        throw error;
      }
      await sleep(3000);
    }
  }
}

// Disconnect cleanly so the process can stop without hanging sockets.
async function disconnectProducer() {
  await producer.disconnect();
}

module.exports = {
  producer,
  connectProducerWithRetry,
  disconnectProducer,
};