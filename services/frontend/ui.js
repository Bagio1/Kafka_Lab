// Small DOM helpers for printing API results and reading form values.
(function attachUiHelpers(global) {
  // Show text or formatted JSON inside a result area.
  function show(id, data) {
    document.getElementById(id).textContent =
      typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  }

  // Read the review form and build the payload expected by the API.
  function getReviewPayload() {
    return {
      restaurant: {
        name: document.getElementById('restaurantName').value,
        city: document.getElementById('restaurantCity').value,
      },
      review: {
        user_name: document.getElementById('userName').value,
        rating: Number(document.getElementById('rating').value),
        comment: document.getElementById('comment').value,
      },
    };
  }

  // Build the query string used by the review search screen.
  function getSearchQuery() {
    const city = encodeURIComponent(document.getElementById('searchCity').value);
    const restaurantName = encodeURIComponent(document.getElementById('searchRestaurant').value);
    const minRating = encodeURIComponent(document.getElementById('searchMinRating').value);
    return `/search/reviews?city=${city}&restaurant_name=${restaurantName}&min_rating=${minRating}`;
  }

  // Build the query string for the selected report button.
  function getReportQuery(path) {
    const city = encodeURIComponent(document.getElementById('reportCity').value);
    const limit = encodeURIComponent(document.getElementById('reportLimit').value);
    const separator = path.includes('?') ? '&' : '?';
    return `${path}${separator}city=${city}&limit=${limit}`;
  }

  global.AppUi = {
    show,
    getReviewPayload,
    getSearchQuery,
    getReportQuery,
  };
})(window);