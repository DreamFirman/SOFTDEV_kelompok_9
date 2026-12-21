const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Browser-origin validation for state-changing requests that use cookie auth.
 * Non-browser clients (e.g. Postman) may omit Origin; browser requests with
 * an Origin must match the server's explicit allowlist.
 */
function createCsrfProtection(allowedOrigins) {
    const originSet = new Set(allowedOrigins);

    return function csrfProtection(req, res, next) {
        if (SAFE_METHODS.has(req.method)) return next();

        const origin = req.get('origin');
        const fetchSite = req.get('sec-fetch-site');

        if (fetchSite === 'cross-site') {
            return res.status(403).json({
                success: false,
                message: 'Permintaan lintas situs ditolak.'
            });
        }

        if (origin && !originSet.has(origin)) {
            return res.status(403).json({
                success: false,
                message: 'Origin tidak diizinkan untuk operasi ini.'
            });
        }

        return next();
    };
}

module.exports = { createCsrfProtection };
