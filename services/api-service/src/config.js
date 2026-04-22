// Core runtime settings for the API service.
const PORT = Number(process.env.PORT || 8080);
const DATA_SERVICE_URL = process.env.DATA_SERVICE_URL || 'http://data-service:8081';
const KAFKA_BROKERS = (process.env.KAFKA_BROKERS || 'kafka:9092')
  .split(',')
  .map((item) => item.trim());
const TOPIC = process.env.KAFKA_TOPIC_REVIEWS_CREATED || 'reviews.created';

module.exports = {
  PORT,
  DATA_SERVICE_URL,
  KAFKA_BROKERS,
  TOPIC,
};