const { rateLimit } = require('express-rate-limit');

const isTest = process.env.NODE_ENV === 'test';
const loginLimit = Number(process.env.AUTH_LOGIN_RATE_LIMIT || (isTest ? 100 : 5));
const registerLimit = Number(process.env.AUTH_REGISTER_RATE_LIMIT || (isTest ? 100 : 10));

const authLoginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: loginLimit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Terlalu banyak percobaan login. Silakan coba kembali nanti.'
    }
});

const authRegisterLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: registerLimit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Terlalu banyak percobaan registrasi. Silakan coba kembali nanti.'
    }
});

module.exports = { authLoginLimiter, authRegisterLimiter };
