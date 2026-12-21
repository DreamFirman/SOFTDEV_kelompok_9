const bcrypt = require('bcrypt');
const db = require('../config/database');
const {
    createAuthToken,
    setAuthCookie,
    clearAuthCookie
} = require('../utils/tokenUtils');

const BCRYPT_SALT_ROUNDS = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmail(value) {
    return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function buildPublicUser(row) {
    return {
        id_user: row.id_user,
        nama: row.nama,
        email: row.email,
        id_role: row.id_role,
        role: row.nama_role
    };
}

function validateRegistration({ name, email, password }) {
    const errors = {};
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = normalizeEmail(email);

    if (cleanName.length < 3 || cleanName.length > 100) {
        errors.name = 'Nama harus terdiri dari 3 sampai 100 karakter.';
    }

    if (!cleanEmail || cleanEmail.length > 100 || !EMAIL_PATTERN.test(cleanEmail)) {
        errors.email = 'Format email tidak valid atau melebihi 100 karakter.';
    }

    if (typeof password !== 'string' || password.length < 8) {
        errors.password = 'Password minimal 8 karakter.';
    } else if (Buffer.byteLength(password, 'utf8') > 72) {
        errors.password = 'Password tidak boleh melebihi 72 byte.';
    }

    return { errors, cleanName, cleanEmail };
}

async function register(req, res, next) {
    try {
        const { name, email, password } = req.body || {};
        const validation = validateRegistration({ name, email, password });

        if (Object.keys(validation.errors).length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Data registrasi tidak valid.',
                errors: validation.errors
            });
        }

        const [existingUsers] = await db.execute(
            'SELECT id_user FROM users WHERE email = ? LIMIT 1',
            [validation.cleanEmail]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Email sudah terdaftar.'
            });
        }

        const [roles] = await db.execute(
            'SELECT id_role, nama_role FROM roles WHERE nama_role = ? LIMIT 1',
            ['Kasir']
        );

        if (roles.length === 0) {
            return res.status(500).json({
                success: false,
                message: 'Role default Kasir belum tersedia pada database.'
            });
        }

        const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
        const [insertResult] = await db.execute(
            `INSERT INTO users (nama, email, password_hash, id_role)
             VALUES (?, ?, ?, ?)`,
            [validation.cleanName, validation.cleanEmail, passwordHash, roles[0].id_role]
        );

        const user = {
            id_user: insertResult.insertId,
            nama: validation.cleanName,
            email: validation.cleanEmail,
            id_role: roles[0].id_role,
            nama_role: roles[0].nama_role
        };

        const token = createAuthToken(user);
        setAuthCookie(res, token);

        return res.status(201).json({
            success: true,
            message: 'Registrasi berhasil.',
            user: buildPublicUser(user)
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Email sudah terdaftar.'
            });
        }
        return next(error);
    }
}

async function login(req, res, next) {
    try {
        const email = normalizeEmail(req.body?.email);
        const password = req.body?.password;

        if (!email || email.length > 100 || !EMAIL_PATTERN.test(email)
            || typeof password !== 'string' || !password
            || Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                success: false,
                message: 'Email atau password tidak memenuhi format yang ditentukan.'
            });
        }

        const [users] = await db.execute(
            `SELECT u.id_user, u.nama, u.email, u.password_hash, u.id_role,
                    r.nama_role
             FROM users AS u
             INNER JOIN roles AS r ON r.id_role = u.id_role
             WHERE u.email = ?
             LIMIT 1`,
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah.'
            });
        }

        const user = users[0];
        const passwordMatches = await bcrypt.compare(password, user.password_hash);

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah.'
            });
        }

        const token = createAuthToken(user);
        setAuthCookie(res, token);

        return res.status(200).json({
            success: true,
            message: 'Login berhasil.',
            user: buildPublicUser(user)
        });
    } catch (error) {
        return next(error);
    }
}

async function getCurrentUser(req, res, next) {
    try {
        return res.status(200).json({
            success: true,
            user: {
                id_user: req.auth.id_user,
                nama: req.auth.nama,
                email: req.auth.email,
                id_role: req.auth.id_role,
                role: req.auth.role
            }
        });
    } catch (error) {
        return next(error);
    }
}

function logout(req, res) {
    clearAuthCookie(res);
    return res.status(200).json({
        success: true,
        message: 'Logout berhasil.'
    });
}

function adminCheck(req, res) {
    return res.status(200).json({
        success: true,
        message: 'Akses Administrator berhasil diverifikasi.',
        user: req.auth
    });
}

module.exports = {
    register,
    login,
    getCurrentUser,
    logout,
    adminCheck
};
