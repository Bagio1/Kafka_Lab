// Browser API helpers are grouped here so network logic stays out of UI wiring.
(function attachApiHelpers(global) {
  // Read the base API URL from the input field and normalize the trailing slash.
  function apiBase() {
    return document.getElementById('apiBaseUrl').value.trim().replace(/\/$/, '');
  }

  // Send a request to the backend and parse JSON when possible.
  async function requestJson(path, options = {}) {
    const response = await fetch(`${apiBase()}${path}`, options);
    const text = await response.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    if (!response.ok) {
      throw new Error(typeof data === 'string' ? data : JSON.stringify(data, null, 2));
    }

    return data;
  }

  global.AppApi = {
    requestJson,
  };
})(window);