// Kafka client used to consume created-review events.
const { Kafka, logLevel } = require('kafkajs');

// Kafka settings and shared retry helper.
const { KAFKA_BROKERS, TOPIC, GROUP_ID } = require('../config');
const { sleep } = require('../utils/sleep');

const kafka = new Kafka({
  clientId: 'data-service',
  brokers: KAFKA_BROKERS,
  logLevel: logLevel.NOTHING,
});

const consumer = kafka.consumer({ groupId: GROUP_ID });

// Connect and subscribe with retries while Kafka is still starting up.
async function connectKafkaConsumer(maxAttempts = 20) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await consumer.connect();
      await consumer.subscribe({ topic: TOPIC, fromBeginning: true });
      console.log(`[data-service] Kafka consumer subscribed to ${TOPIC}`);
      return;
    } catch (error) {
      console.error(`[data-service] Kafka connection attempt ${attempt} failed: ${error.message}`);
      if (attempt === maxAttempts) {
        throw error;
      }
      await sleep(3000);
    }
  }
}

// Disconnect the consumer during shutdown.
async function disconnectConsumer() {
  await consumer.disconnect();
}

module.exports = {
  consumer,
  connectKafkaConsumer,
  disconnectConsumer,
};