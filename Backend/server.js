const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const helmet = require('helmet');

// Load environment variables
dotenv.config();

const {
    globalLimiter,
    authLimiter,
    uploadLimiter,
    globalErrorHandler,
    notFoundHandler
} = require('./middlewares/security');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Trust Proxy ──────────────────────────────────────────────────
// Required for correct client IP detection behind reverse proxies (Vercel, Nginx, etc.)
app.set('trust proxy', 1);

// Disable X-Powered-By header (defense in depth — helmet also does this)
app.disable('x-powered-by');

// ── Initialize Database ──────────────────────────────────────────
const initDb = require('./models/initDb');
initDb(); // Run DB migrations

// ── Security Middlewares ─────────────────────────────────────────

// Helmet — comprehensive HTTP security headers
app.use(helmet({
    crossOriginResourcePolicy: false, // Allow images/PDFs to be loaded from this server
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "blob:"],
            connectSrc: ["'self'"],
            fontSrc: ["'self'"],
            objectSrc: ["'none'"],
            frameSrc: ["'none'"],
        }
    },
    strictTransportSecurity: {
        maxAge: 31536000,        // 1 year
        includeSubDomains: true,
        preload: true
    },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    xContentTypeOptions: true,   // nosniff
    xFrameOptions: { action: 'deny' },
}));

// CORS — locked down to frontend origin only
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map(origin => origin.trim());

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (server-to-server, mobile apps, curl)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400 // Cache preflight for 24h
}));

// Global rate limiter — 100 requests per 15 min per IP
app.use(globalLimiter);

// Body parsers with size limits
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// ── Static Files ─────────────────────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
    maxAge: '1d',           // Cache uploaded files for 1 day
    etag: true,
    lastModified: true,
}));

// ── Route-Specific Rate Limiters ─────────────────────────────────
// Auth routes — strict brute-force protection
app.use('/api/auth', authLimiter);

// Upload routes — prevent abuse
app.use('/api/upload', uploadLimiter);

// ── Routes ───────────────────────────────────────────────────────
const indexRoutes = require('./routes/index');
app.use('/api', indexRoutes);

// Base route for health check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Backend Server is running.',
        environment: process.env.NODE_ENV || 'development'
    });
});

// ── Error Handling ───────────────────────────────────────────────
// 404 — catch undefined routes (must be after all route definitions)
app.use(notFoundHandler);

// Global error handler (must be the last middleware)
app.use(globalErrorHandler);

// ── Start Server ─────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log(`CORS origins: ${allowedOrigins.join(', ')}`);
    });
}

module.exports = app;
