const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');

// Public routes - IMPORTANT: /departments must be before /:id if you add later
router.get('/departments', facultyController.getDepartments);
router.get('/', facultyController.getAll);

module.exports = router;