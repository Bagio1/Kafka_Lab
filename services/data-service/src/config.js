// Runtime settings for the data service and its external dependencies.
const PORT = Number(process.env.PORT || 8081);
const PGHOST = process.env.PGHOST || 'postgres';
const PGPORT = Number(process.env.PGPORT || 5432);
const PGDATABASE = process.env.PGDATABASE || 'restaurant_reviews';
const PGUSER = process.env.PGUSER || 'postgres';
const PGPASSWORD = process.env.PGPASSWORD || 'postgres';
const KAFKA_BROKERS = (process.env.KAFKA_BROKERS || 'kafka:9092')
  .split(',')
  .map((item) => item.trim());
const TOPIC = process.env.KAFKA_TOPIC_REVIEWS_CREATED || 'reviews.created';
const GROUP_ID = process.env.KAFKA_CONSUMER_GROUP || 'data-service';

module.exports = {
  PORT,
  PGHOST,
  PGPORT,
  PGDATABASE,
  PGUSER,
  PGPASSWORD,
  KAFKA_BROKERS,
  TOPIC,
  GROUP_ID,
};