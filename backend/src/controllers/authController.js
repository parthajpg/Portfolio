const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { adminDB } = require('../config/db');
const { sendSuccess, sendError } = require('../utils/responseFormatter');

const JWT_SECRET = process.env.JWT_SECRET || 'portfolio_dev_secret_change_in_prod';

const signToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const cleanEmail = email ? email.trim() : '';

    console.log('[DEBUG LOGIN] Received email:', cleanEmail, 'Received password length:', password ? password.length : 0);

    if (!cleanEmail || !password) {
      return sendError(res, 400, 'Email and password are required');
    }

    const admin = adminDB.findByEmail(cleanEmail);
    console.log('[DEBUG LOGIN] Found admin:', admin ? { email: admin.email, passwordHash: admin.password } : 'NONE');

    if (!admin) {
      return sendError(res, 401, 'Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    console.log('[DEBUG LOGIN] Bcrypt match:', isMatch);
    if (!isMatch) {
      return sendError(res, 401, 'Invalid credentials');
    }

    adminDB.updateLastLogin(admin._id);

    const token = signToken(admin._id);

    // Return admin without password
    const { password: _, ...adminSafe } = admin;

    sendSuccess(res, 200, 'Login successful', { token, admin: adminSafe });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/logout
exports.logout = async (req, res) => {
  sendSuccess(res, 200, 'Logged out successfully');
};

// GET /api/auth/me
exports.getMe = async (req, res, next) => {
  try {
    const admin = adminDB.findById(req.user.id);
    if (!admin) {
      return sendError(res, 404, 'Admin not found');
    }
    const { password: _, ...adminSafe } = admin;
    sendSuccess(res, 200, 'Admin retrieved', { admin: adminSafe });
  } catch (error) {
    next(error);
  }
};
