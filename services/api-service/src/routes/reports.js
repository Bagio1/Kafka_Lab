// Proxy helpers forward query parameters to the internal data service.
const { proxyGet } = require('../utils/proxy');

// Register read-only endpoints that delegate to the data service.
function registerReportRoutes(app) {
  app.get('/search/reviews', (req, res) => proxyGet(req, res, '/search/reviews'));
  app.get('/reports/top-restaurants-by-rating', (req, res) =>
    proxyGet(req, res, '/reports/top-restaurants-by-rating'));
  app.get('/reports/reviews-per-day', (req, res) => proxyGet(req, res, '/reports/reviews-per-day'));
  app.get('/reports/most-reviewed-restaurants', (req, res) =>
    proxyGet(req, res, '/reports/most-reviewed-restaurants'));
}

module.exports = {
  registerReportRoutes,
};