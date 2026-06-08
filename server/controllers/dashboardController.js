const User = require('../models/User');
const Course = require('../models/Course');
const Payment = require('../models/Payment');
const Enrollment = require('../models/Enrollment');

// GET /api/admin/stats
const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments();
    const allPayments = await Payment.find({ paymentStatus: 'success' });
    const totalRevenue = allPayments.reduce((sum, p) => sum + p.finalAmount, 0);
    const totalPayments = await Payment.countDocuments();

    res.json({ totalUsers, totalCourses, totalRevenue, totalPayments });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/student-stats/:userId
const getStudentStats = async (req, res, next) => {
  try {
    const userId = req.params.userId || req.user._id;

    const enrollments = await Enrollment.find({ userId }).populate('courseId', 'title thumbnail');
    const payments = await Payment.find({ userId, paymentStatus: 'success' });
    const totalSpent = payments.reduce((sum, p) => sum + p.finalAmount, 0);

    res.json({
      purchasedCourses: enrollments.length,
      totalPayments: payments.length,
      totalSpent,
      enrollments
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAdminStats, getStudentStats };
