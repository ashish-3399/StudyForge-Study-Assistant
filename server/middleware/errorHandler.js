/**
 * Global Express error-handling middleware.
 * Catches all unhandled errors and returns a consistent JSON response.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, _next) => {
  console.error('[Error]', err.message || err);

  const statusCode = err.statusCode || 500;
  const message = err.isOperational
    ? err.message
    : 'An unexpected error occurred on the server.';

  res.status(statusCode).json({ error: message });
};

module.exports = errorHandler;
