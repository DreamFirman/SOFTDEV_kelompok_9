function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        if (!req.auth) {
            return res.status(401).json({
                success: false,
                message: 'Autentikasi diperlukan.'
            });
        }

        if (!allowedRoles.includes(req.auth.role)) {
            return res.status(403).json({
                success: false,
                message: 'Akses ditolak. Role pengguna tidak memiliki izin.'
            });
        }

        return next();
    };
}

module.exports = { authorizeRoles };
