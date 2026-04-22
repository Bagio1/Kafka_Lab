// Event handlers connect buttons and forms to the backend API.
(function attachHandlers(global) {
  const { requestJson } = global.AppApi;
  const { show, getReviewPayload, getSearchQuery, getReportQuery } = global.AppUi;

  // Load any selected report and print the result box.
  async function loadReport(path) {
    try {
      const data = await requestJson(path);
      show('reportResult', data);
    } catch (error) {
      show('reportResult', `Error: ${error.message}`);
    }
  }

  // Attach all page listeners once after the scripts are loaded.
  function registerEventHandlers() {
    document.getElementById('checkHealthBtn').addEventListener('click', async () => {
      try {
        const data = await requestJson('/health');
        show('healthResult', data);
      } catch (error) {
        show('healthResult', `Error: ${error.message}`);
      }
    });

    document.getElementById('reviewForm').addEventListener('submit', async (event) => {
      event.preventDefault();

      try {
        const data = await requestJson('/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(getReviewPayload()),
        });
        show('reviewResult', data);
      } catch (error) {
        show('reviewResult', `Error: ${error.message}`);
      }
    });

    document.getElementById('searchBtn').addEventListener('click', async () => {
      try {
        const data = await requestJson(getSearchQuery());
        show('searchResult', data);
      } catch (error) {
        show('searchResult', `Error: ${error.message}`);
      }
    });

    document.getElementById('topRatedBtn').addEventListener('click', () => {
      loadReport(getReportQuery('/reports/top-restaurants-by-rating'));
    });

    // This report ignores the limit on the backend, but keeping one builder keeps the UI simple.
    document.getElementById('reviewsPerDayBtn').addEventListener('click', () => {
      loadReport(getReportQuery('/reports/reviews-per-day'));
    });

    document.getElementById('mostReviewedBtn').addEventListener('click', () => {
      loadReport(getReportQuery('/reports/most-reviewed-restaurants'));
    });
  }

  global.AppHandlers = {
    registerEventHandlers,
  };
})(window);