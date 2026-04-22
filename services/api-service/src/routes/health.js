// Health route used by Docker and quick manual checks.
function registerHealthRoute(app) {
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'api-service' });
  });
}

module.exports = {
  registerHealthRoute,
};