// URL tools are used to safely rebuild proxied request URLs.
const { URL } = require('url');

// Internal service address used by search and report endpoints.
const { DATA_SERVICE_URL } = require('../config');

// Forward read requests to the data service and preserve its response body.
async function proxyGet(req, res, endpointPath) {
  try {
    const url = new URL(`${DATA_SERVICE_URL}${endpointPath}`);

    for (const [key, value] of Object.entries(req.query)) {
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        url.searchParams.set(key, String(value));
      }
    }

    const response = await fetch(url);
    const text = await response.text();
    const contentType = response.headers.get('content-type') || 'application/json';

    res.status(response.status).type(contentType).send(text);
  } catch (error) {
    console.error(`[api-service] Proxy request failed for ${endpointPath}: ${error.message}`);
    res.status(502).json({ error: 'Failed to reach data service' });
  }
}

module.exports = {
  proxyGet,
};