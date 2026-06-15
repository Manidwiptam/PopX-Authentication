const requestLog = new Map();

function getClientKey(req) {
  return `${req.ip}:${req.route?.path || req.path}`;
}

export function rateLimit({ windowMs, maxRequests, message }) {
  return (req, res, next) => {
    const now = Date.now();
    const key = getClientKey(req);
    const history = requestLog.get(key) || [];
    const recentHistory = history.filter((timestamp) => now - timestamp < windowMs);

    if (recentHistory.length >= maxRequests) {
      return res.status(429).json({ message });
    }

    recentHistory.push(now);
    requestLog.set(key, recentHistory);
    return next();
  };
}

