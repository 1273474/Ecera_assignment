const express = require('express');
const router = express.Router();
const { getAdminStats, getStudentStats } = require('../controllers/dashboardController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/admin-stats', protect, adminOnly, getAdminStats);
router.get('/student-stats', protect, getStudentStats);

module.exports = router;
