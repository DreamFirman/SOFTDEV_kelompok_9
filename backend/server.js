
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const {
    getJwtSecret,
    getCookieSettings
} = require('./utils/tokenUtils');

const app = express();

const allowedOrigins = (
    process.env.FRONTEND_ORIGINS ||
    'http://localhost:5173,http://localhost:5174'
)
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.disable('x-powered-by');

app.set(
    'trust proxy',
    process.env.TRUST_PROXY === 'true' ? 1 : false
);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(
            new Error('Origin tidak diizinkan oleh kebijakan CORS.')
        );
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Backend KasirKita berhasil berjalan.'
    });
});

app.get('/api/test-db', async (req, res, next) => {
    try {
        const [rows] = await db.query(
            'SELECT DATABASE() AS database_name'
        );

        return res.status(200).json({
            success: true,
            message: 'Database berhasil terhubung.',
            database: rows[0].database_name
        });
    } catch (error) {
        return next(error);
    }
});

app.use('/api/auth', authRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint tidak ditemukan.'
    });
});

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);

    if (error.message === 'Origin tidak diizinkan oleh kebijakan CORS.') {
        return res.status(403).json({
            success: false,
            message: error.message
        });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            message: 'Format JSON pada request body tidak valid.'
        });
    }

    console.error('API error:', error.message);

    return res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan internal pada server.'
    });
});

if (require.main === module) {
    try {
        getJwtSecret();
        getCookieSettings();

        const port = Number(process.env.PORT || 3000);

        app.listen(port, () => {
            console.log(`Server KasirKita berjalan pada port ${port}.`);
            console.log(
                `CORS origins: ${allowedOrigins.join(', ')}`
            );
        });
    } catch (error) {
        console.error(
            `Konfigurasi server tidak valid: ${error.message}`
        );
        process.exit(1);
    }
}

module.exports = app;
