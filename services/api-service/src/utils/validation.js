// Validate the shape of incoming review payloads before publishing events.
function validateReviewPayload(body) {
  if (!body || typeof body !== 'object') {
    return 'Body must be a JSON object';
  }

  const { restaurant, review } = body;

  if (!restaurant || typeof restaurant !== 'object') {
    return 'restaurant is required';
  }

  if (!review || typeof review !== 'object') {
    return 'review is required';
  }

  if (!restaurant.name || typeof restaurant.name !== 'string' || !restaurant.name.trim()) {
    return 'restaurant.name is required';
  }

  if (!restaurant.city || typeof restaurant.city !== 'string' || !restaurant.city.trim()) {
    return 'restaurant.city is required';
  }

  if (!review.user_name || typeof review.user_name !== 'string' || !review.user_name.trim()) {
    return 'review.user_name is required';
  }

  const rating = Number(review.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return 'review.rating must be an integer between 1 and 5';
  }

  if (review.comment !== undefined && review.comment !== null && typeof review.comment !== 'string') {
    return 'review.comment must be a string';
  }

  return null;
}

module.exports = {
  validateReviewPayload,
};