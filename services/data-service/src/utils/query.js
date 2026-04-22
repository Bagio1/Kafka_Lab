// Utility helpers for building dynamic SQL filters.

// Add a SQL condition only when the related request value is present.
function addCondition(conditions, values, sql, value, transform = (item) => item) {
  if (value !== undefined && value !== null && String(value).trim() !== '') {
    values.push(transform(value));
    conditions.push(`${sql} $${values.length}`);
  }
}

// Parse a numeric report limit and fall back to a safe default.
function parseLimit(value, fallback = 10) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

module.exports = {
  addCondition,
  parseLimit,
};