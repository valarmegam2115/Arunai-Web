const express = require('express');
const router = express.Router();

// GET /api/status
router.get('/status', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is functional.'
    });
});

const authRoutes = require('./auth');
const newsRoutes = require('./news');
const ourEventsRoutes = require('./ourEvents');
const extraCurricularRoutes = require('./extraCurricular');
const documentRoutes = require('./document');
const academicCalendarRoutes = require('./academicCalendar');
const academicCouncilRoutes = require('./academicCouncil');
const codeOfConductRoutes = require('./codeOfConduct');
const recruiterRoutes = require('./recruiterRoutes');
const departmentRoutes = require('./department');
const coeCircularRoutes = require('./coeCircularRoutes');
const iqacRoutes = require('./iqac');
const galleryRoutes = require('./gallery');
const facultyRoutes = require('./faculty');
const researchRoutes = require('./research');
const uploadRoutes = require('./upload');
router.use('/auth', authRoutes);
router.use('/news', newsRoutes);
router.use('/our-events', ourEventsRoutes);
router.use('/extra-curricular', extraCurricularRoutes);
router.use('/documents', documentRoutes);
router.use('/academic-calendars', academicCalendarRoutes);
router.use('/academic-council', academicCouncilRoutes);
router.use('/code-of-conduct', codeOfConductRoutes);
router.use('/recruiters', recruiterRoutes);
router.use('/departments', departmentRoutes);
router.use('/coe-circulars', coeCircularRoutes);
router.use('/iqac', iqacRoutes);
router.use('/gallery', galleryRoutes);
router.use('/faculty', facultyRoutes);

router.use('/upload', uploadRoutes);
router.use('/research', researchRoutes);

module.exports = router;
