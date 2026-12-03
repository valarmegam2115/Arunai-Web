const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { verifyToken } = require('../middlewares/authMiddleware');

// Absolute upload directory
const UPLOAD_DIR = path.resolve(__dirname, '../uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Allowed file extensions and MIME types
const ALLOWED_EXTENSIONS = [
    '.pdf', '.jpg', '.jpeg', '.png', '.webp', '.gif'
];

const ALLOWED_MIME_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif'
];

// Match actual file signatures with allowed extensions
const ALLOWED_SIGNATURES = {
    pdf: ['.pdf'],
    jpg: ['.jpg', '.jpeg'],
    png: ['.png'],
    webp: ['.webp'],
    gif: ['.gif']
};

// Initial file filter
const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;

    if (
        ALLOWED_EXTENSIONS.includes(ext) &&
        ALLOWED_MIME_TYPES.includes(mime)
    ) {
        cb(null, true);
    } else {
        cb(new Error('File type not allowed. Accepted: PDF and common image formats.'), false);
    }
};

// Secure storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },

    filename: (req, file, cb) => {
        const originalName = path.basename(file.originalname);

        const sanitized = originalName
            .replace(/[^a-zA-Z0-9._-]/g, '_')
            .replace(/\.\./g, '_')
            .substring(0, 150);

        const uniqueSuffix =
            Date.now() + '-' + require('crypto').randomBytes(8).toString('hex');

        cb(null, uniqueSuffix + '-' + sanitized);
    }
});

// Multer configuration
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 1
    }
});

// Delete an uploaded file if verification fails
const deleteUploadedFile = async (filePath) => {
    if (!filePath) return;

    try {
        await fs.promises.unlink(filePath);
    } catch (error) {
        console.error('Upload cleanup error:', error.message);
    }
};

// Protected upload endpoint
router.post('/', verifyToken, (req, res) => {

    upload.single('file')(req, res, async (err) => {

        if (err) {
            if (err.code === 'LIMIT_FILE_SIZE') {
                return res.status(413).json({
                    success: false,
                    message: 'File too large. Maximum size is 10MB.'
                });
            }

            if (err.code === 'LIMIT_UNEXPECTED_FILE') {
                return res.status(400).json({
                    success: false,
                    message: 'Only one file is allowed per request.'
                });
            }

            if (err.message && err.message.includes('File type not allowed')) {
                return res.status(400).json({
                    success: false,
                    message: err.message
                });
            }

            console.error('Upload error:', err.message);

            return res.status(400).json({
                success: false,
                message: 'Unable to process the uploaded file.'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded.'
            });
        }

        try {
            // Verify actual file content, not just its extension or MIME type
            const { fileTypeFromFile } = await import('file-type');

            const detected = await fileTypeFromFile(req.file.path);

            if (!detected) {
                await deleteUploadedFile(req.file.path);

                return res.status(400).json({
                    success: false,
                    message: 'Unable to identify the actual file format.'
                });
            }

            const actualExtension = '.' + detected.ext;
            const originalExtension =
                path.extname(req.file.originalname).toLowerCase();

            const allowedExtensions =
                ALLOWED_SIGNATURES[detected.ext] || [];

            // Check actual signature, original extension and MIME type
            if (
                !allowedExtensions.includes(originalExtension) ||
                !ALLOWED_MIME_TYPES.includes(detected.mime) ||
                !ALLOWED_EXTENSIONS.includes(actualExtension) &&
                    !(detected.ext === 'jpg' && originalExtension === '.jpeg')
            ) {
                await deleteUploadedFile(req.file.path);

                return res.status(400).json({
                    success: false,
                    message: 'File content does not match an allowed file format.'
                });
            }

            // Preserve the existing public upload URL format
            const baseUrl = (
                process.env.BASE_URL ||
                `${req.protocol}://${req.get('host')}`
            ).replace(/\/+$/, '');

            const fileUrl = `${baseUrl}/uploads/${encodeURIComponent(req.file.filename)}`;

            return res.status(200).json({
                success: true,
                data: {
                    url: fileUrl
                }
            });

        } catch (error) {
            await deleteUploadedFile(req.file.path);

            console.error('File verification error:', error.message);

            return res.status(400).json({
                success: false,
                message: 'File verification failed. Please upload a valid PDF or image.'
            });
        }
    });
});

module.exports = router;
