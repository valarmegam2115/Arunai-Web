const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/galleryController');
const { verifyToken } = require('../middlewares/authMiddleware');

// Public route to fetch all items
router.get('/', galleryController.getAllGalleryItems);

// Protected admin routes
router.post('/', verifyToken, galleryController.createGalleryItem);
router.put('/:id', verifyToken, galleryController.updateGalleryItem);
router.delete('/:id', verifyToken, galleryController.deleteGalleryItem);

module.exports = router;
