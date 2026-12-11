const rateLimit = require('express-rate-limit');

// ── Global Rate Limiter ──────────────────────────────────────────
// 100 requests per 15 minutes per IP for all routes
const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000,
    standardHeaders: true,   // Return rate limit info in `RateLimit-*` headers
    legacyHeaders: false,    // Disable `X-RateLimit-*` headers
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes.'
    }
});

// ── Auth Rate Limiter ────────────────────────────────────────────
// 5 login attempts per 15 minutes per IP (brute-force protection)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many login attempts. Please try again after 15 minutes.'
    }
});

// ── Upload Rate Limiter ──────────────────────────────────────────
// 20 uploads per 15 minutes per IP
const uploadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many uploads. Please try again after 15 minutes.'
    }
});

// ── Global Error Handler ─────────────────────────────────────────
// Catches all unhandled errors and prevents stack traces from leaking
const globalErrorHandler = (err, req, res, next) => {
    // Log the full error internally
    console.error(`[${new Date().toISOString()}] Error:`, err.message);
    if (process.env.NODE_ENV === 'development') {
        console.error(err.stack);
    }

    // Multer-specific errors
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({
            success: false,
            message: 'File too large. Maximum size is 10MB.'
        });
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({
            success: false,
            message: 'Unexpected file field.'
        });
    }

    // Generic error response — never expose internals in production
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: process.env.NODE_ENV === 'production'
            ? 'An unexpected error occurred.'
            : err.message || 'Internal server error.'
    });
};

// ── 404 Handler ──────────────────────────────────────────────────
// Catch-all for undefined routes
const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found.`
    });
};

module.exports = {
    globalLimiter,
    authLimiter,
    uploadLimiter,
    globalErrorHandler,
    notFoundHandler
};
