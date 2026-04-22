// Express provides the HTTP API for querying stored review data.
const express = require('express');

// Route registrars keep startup separate from endpoint logic.
const { registerHealthRoute } = require('./routes/health');
const { registerSearchRoutes } = require('./routes/search');
const { registerReportRoutes } = require('./routes/reports');

// Build the data service app with all REST endpoints attached.
function createApp() {
  const app = express();
  app.use(express.json());

  registerHealthRoute(app);
  registerSearchRoutes(app);
  registerReportRoutes(app);

  return app;
}

module.exports = {
  createApp,
};