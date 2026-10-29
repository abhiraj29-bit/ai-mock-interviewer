const AppError = require("../utils/AppError");

/**
 * Creates an in-memory sliding-window rate limiter middleware.
 * Uses req.user._id (or req.ip) as key.
 *
 * @param {object} options
 * @param {number} [options.windowMs=60000] - Window duration in milliseconds
 * @param {number} [options.max=15] - Maximum allowed requests within window
 * @param {string} [options.message="Too many requests. Please wait before retrying."]
 */
const createRateLimiter = ({
  windowMs = 60000,
  max = 15,
  message = "Too many requests. Please wait before retrying.",
} = {}) => {
  const requestLogs = new Map();

  // Periodic cleanup of expired entries every 2 minutes
  const cleanupInterval = setInterval(() => {
    const now = Date.now();
    for (const [key, timestamps] of requestLogs.entries()) {
      const valid = timestamps.filter((t) => now - t < windowMs);
      if (valid.length === 0) {
        requestLogs.delete(key);
      } else {
        requestLogs.set(key, valid);
      }
    }
  }, 120000);

  if (cleanupInterval.unref) {
    cleanupInterval.unref();
  }

  return (req, res, next) => {
    const identifier = req.user?._id ? req.user._id.toString() : req.ip || "unknown";
    const key = `${identifier}:${req.baseUrl}${req.path}`;
    const now = Date.now();

    const existingTimestamps = requestLogs.get(key) || [];
    const recentTimestamps = existingTimestamps.filter((t) => now - t < windowMs);

    if (recentTimestamps.length >= max) {
      const oldest = recentTimestamps[0];
      const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
      res.setHeader("Retry-After", retryAfterSeconds);
      return next(new AppError(`${message} Retry after ${retryAfterSeconds}s.`, 429));
    }

    recentTimestamps.push(now);
    requestLogs.set(key, recentTimestamps);
    next();
  };
};

module.exports = { createRateLimiter };
