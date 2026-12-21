const db = require('../config/database');
const { extractAuthToken, verifyAuthToken } = require('../utils/tokenUtils');

async function authenticateToken(req, res, next) {
    let token;

    try {
        token = extractAuthToken(req);
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Konfigurasi autentikasi server belum valid.'
        });
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Autentikasi diperlukan. Silakan login terlebih dahulu.'
        });
    }

    try {
        const payload = verifyAuthToken(token);
        const userId = Number(payload.sub);

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(401).json({
                success: false,
                message: 'Token autentikasi tidak valid.'
            });
        }

        // Load the current role from the database so role changes take effect
        // immediately instead of waiting for an old JWT to expire.
        const [users] = await db.execute(
            `SELECT u.id_user, u.nama, u.email, u.id_role, r.nama_role
             FROM users AS u
             INNER JOIN roles AS r ON r.id_role = u.id_role
             WHERE u.id_user = ?
             LIMIT 1`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Akun tidak ditemukan atau sudah tidak aktif.'
            });
        }

        const user = users[0];
        req.auth = {
            id_user: user.id_user,
            nama: user.nama,
            email: user.email,
            id_role: user.id_role,
            role: user.nama_role
        };

        return next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Sesi telah berakhir. Silakan login kembali.'
            });
        }

        if (error.name === 'JsonWebTokenError' || error.name === 'NotBeforeError') {
            return res.status(401).json({
                success: false,
                message: 'Token autentikasi tidak valid.'
            });
        }

        return next(error);
    }
}

module.exports = { authenticateToken };
