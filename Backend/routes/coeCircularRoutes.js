const express = require('express');
const router = express.Router();

const coeCircularController = require('../controllers/coeCircularController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/', coeCircularController.getAllCirculars);

router.post('/', verifyToken, coeCircularController.createCircular);
router.put('/:id', verifyToken, coeCircularController.updateCircular);
router.delete('/:id', verifyToken, coeCircularController.deleteCircular);

module.exports = router;
