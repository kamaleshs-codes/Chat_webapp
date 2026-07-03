// Catches any error thrown/passed inside route handlers so we don't
// repeat try/catch error-formatting logic in every controller.
// This must be registered LAST in server.js, after all routes.
const errorHandler = (err, req, res, next) => {
  // If a route already set a status code, use it; otherwise default to 500
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message,
    // Only show the stack trace in development, not in production
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { errorHandler };
