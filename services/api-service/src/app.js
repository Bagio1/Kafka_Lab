// Express is the HTTP framework for the public API service.
const express = require('express');

// Application middleware and route registration helpers.
const { corsMiddleware } = require('./middleware/cors');
const { registerHealthRoute } = require('./routes/health');
const { registerReviewRoutes } = require('./routes/reviews');
const { registerReportRoutes } = require('./routes/reports');

// Build the Express app with all middleware and route handlers attached.
function createApp() {
  const app = express();

  app.use(corsMiddleware);
  app.use(express.json());

  registerHealthRoute(app);
  registerReviewRoutes(app);
  registerReportRoutes(app);

  // Final error handler for uncaught Express route errors.
  app.use((err, req, res, next) => {
    console.error(`[api-service] Unhandled error: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

module.exports = {
  createApp,
};