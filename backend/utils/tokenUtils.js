const jwt = require('jsonwebtoken');

const DEFAULT_COOKIE_NAME = 'kasirkita_token';
const JWT_ISSUER = 'kasirkita-api';
const JWT_AUDIENCE = 'kasirkita-web';

function getJwtSecret() {
    const secret = process.env.JWT_SECRET;

    if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
        throw new Error('JWT_SECRET wajib diisi dengan minimal 32 byte karakter acak.');
    }

    return secret;
}

function getCookieSettings() {
    const sameSite = String(process.env.COOKIE_SAME_SITE || 'lax').toLowerCase();
    const secure = process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production';
    const name = process.env.JWT_COOKIE_NAME || DEFAULT_COOKIE_NAME;
    const maxAgeSeconds = Number.parseInt(process.env.JWT_COOKIE_MAX_AGE_SECONDS || '3600', 10);

    if (!['strict', 'lax', 'none'].includes(sameSite)) {
        throw new Error('COOKIE_SAME_SITE harus bernilai strict, lax, atau none.');
    }

    if (sameSite === 'none' && !secure) {
        throw new Error('COOKIE_SAME_SITE=none mewajibkan COOKIE_SECURE=true.');
    }

    if (!Number.isInteger(maxAgeSeconds) || maxAgeSeconds < 60) {
        throw new Error('JWT_COOKIE_MAX_AGE_SECONDS harus berupa integer minimal 60.');
    }

    return { name, sameSite, secure, maxAgeSeconds };
}

function createAuthToken(user) {
    const secret = getJwtSecret();
    const expiresIn = process.env.JWT_EXPIRES_IN || '1h';

    return jwt.sign(
        {
            email: user.email
        },
        secret,
        {
            algorithm: 'HS256',
            subject: String(user.id_user),
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
            expiresIn
        }
    );
}

function verifyAuthToken(token) {
    return jwt.verify(token, getJwtSecret(), {
        algorithms: ['HS256'],
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE
    });
}

function appendCookie(res, value, maxAgeSeconds) {
    const { name, sameSite, secure } = getCookieSettings();
    const parts = [
        `${name}=${value}`,
        'Path=/',
        'HttpOnly',
        `SameSite=${sameSite}`,
        `Max-Age=${maxAgeSeconds}`
    ];

    if (secure) parts.push('Secure');
    res.append('Set-Cookie', parts.join('; '));
}

function setAuthCookie(res, token) {
    const { maxAgeSeconds } = getCookieSettings();
    appendCookie(res, token, maxAgeSeconds);
}

function clearAuthCookie(res) {
    appendCookie(res, '', 0);
}

function getCookieValue(cookieHeader, cookieName) {
    if (!cookieHeader) return null;

    for (const part of cookieHeader.split(';')) {
        const separator = part.indexOf('=');
        if (separator < 0) continue;

        const name = part.slice(0, separator).trim();
        if (name !== cookieName) continue;

        const value = part.slice(separator + 1).trim();
        try {
            return decodeURIComponent(value);
        } catch {
            return value;
        }
    }

    return null;
}

function extractAuthToken(req) {
    const authorization = req.get('authorization');
    if (authorization && /^Bearer\s+/i.test(authorization)) {
        return authorization.replace(/^Bearer\s+/i, '').trim();
    }

    const { name } = getCookieSettings();
    return getCookieValue(req.headers.cookie, name);
}

module.exports = {
    createAuthToken,
    verifyAuthToken,
    setAuthCookie,
    clearAuthCookie,
    extractAuthToken,
    getJwtSecret,
    getCookieSettings
};
