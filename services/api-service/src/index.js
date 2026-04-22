// Startup entry point for the API service.
const { PORT } = require('./config');
const { createApp } = require('./app');
const { connectProducerWithRetry, disconnectProducer } = require('./kafka/producer');

const app = createApp();
let server;

// Close the HTTP server and Kafka connection before exiting the process.
async function shutdown(signal) {
  console.log(`[api-service] Received ${signal}, shutting down`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }

  try {
    await disconnectProducer();
  } catch (error) {
    console.error(`[api-service] Error disconnecting producer: ${error.message}`);
  }

  process.exit(0);
}

// Start the HTTP server only after the Kafka producer is ready.
async function start() {
  await connectProducerWithRetry();

  server = app.listen(PORT, () => {
    console.log(`[api-service] Listening on port ${PORT}`);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start().catch((error) => {
  console.error(`[api-service] Startup failed: ${error.message}`);
  process.exit(1);
});
