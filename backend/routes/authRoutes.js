const express = require('express');
const {
    register,
    login,
    getCurrentUser,
    logout,
    adminCheck
} = require('../controllers/authController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { createCsrfProtection } = require('../middleware/csrfProtection');
const { authLoginLimiter, authRegisterLimiter } = require('../middleware/rateLimiters');

const router = express.Router();
const allowedOrigins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

router.use(createCsrfProtection(allowedOrigins));

router.post('/register', authRegisterLimiter, register);
router.post('/login', authLoginLimiter, login);
router.get('/me', authenticateToken, getCurrentUser);
router.post('/logout', logout);
router.get('/admin-check', authenticateToken, authorizeRoles('Administrator'), adminCheck);

module.exports = router;
