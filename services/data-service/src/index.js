// Startup entry point for the data service.
const { PORT } = require('./config');
const { createApp } = require('./app');
const { waitForDatabase, closePool } = require('./db/pool');
const { connectKafkaConsumer, disconnectConsumer } = require('./kafka/consumer');
const { startConsumerLoop } = require('./services/consumer-loop');

const app = createApp();
let server;

// Close HTTP, Kafka, and database resources before exiting the process.
async function shutdown(signal) {
  console.log(`[data-service] Received ${signal}, shutting down`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }

  try {
    await disconnectConsumer();
  } catch (error) {
    console.error(`[data-service] Error disconnecting consumer: ${error.message}`);
  }

  try {
    await closePool();
  } catch (error) {
    console.error(`[data-service] Error closing database pool: ${error.message}`);
  }

  process.exit(0);
}

// Start the service only after PostgreSQL and Kafka are both available.
async function start() {
  await waitForDatabase();
  await connectKafkaConsumer();
  await startConsumerLoop();

  server = app.listen(PORT, () => {
    console.log(`[data-service] Listening on port ${PORT}`);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start().catch((error) => {
  console.error(`[data-service] Startup failed: ${error.message}`);
  process.exit(1);
});
