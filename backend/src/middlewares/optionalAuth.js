import auth from './auth.js';

// Optional auth: attach user if token present, continue without user if not
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(); // No token — continue as guest
  }
  auth(req, res, next); // Token present — validate it
};

export default optionalAuth;
