const jwt = require('jsonwebtoken');
const { adminDB } = require('../config/db');
const { sendError } = require('../utils/responseFormatter');

const JWT_SECRET = process.env.JWT_SECRET || 'portfolio_dev_secret_change_in_prod';

const protect = (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return sendError(res, 401, 'You are not logged in. Please log in to access this route.');
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const admin = adminDB.findById(decoded.id);

    if (!admin) {
      return sendError(res, 401, 'The user belonging to this token no longer exists.');
    }

    req.user = { id: admin._id, ...admin };
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return sendError(res, 401, 'Invalid token. Please log in again.');
    }
    if (error.name === 'TokenExpiredError') {
      return sendError(res, 401, 'Token expired. Please log in again.');
    }
    next(error);
  }
};

module.exports = { protect };
