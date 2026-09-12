const express = require('express');
const router = express.Router();
const controller = require('../controllers/iqacController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/members', controller.getAllMembers);
router.post('/members', verifyToken, controller.createMember);
router.put('/members/:id', verifyToken, controller.updateMember);
router.delete('/members/:id', verifyToken, controller.deleteMember);

router.get('/settings', controller.getSettings);
router.put('/settings', verifyToken, controller.updateSettings);

module.exports = router;
