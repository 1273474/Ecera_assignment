const Razorpay = require('razorpay');
const crypto = require('crypto');
const Payment = require('../models/Payment');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Coupon = require('../models/Coupon');

// POST /api/payments/create-order
const createOrder = async (req, res, next) => {
  try {
    const { courseId, couponCode, paymentMethod = 'mock' } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'course not found' });
    }

    // check if already enrolled
    const alreadyEnrolled = await Enrollment.findOne({
      userId: req.user._id,
      courseId
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'already enrolled in this course' });
    }

    let discountAmount = 0;
    let couponUsed = '';

    // apply coupon if provided
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });

      if (coupon && coupon.active && new Date(coupon.expiryDate) > new Date()) {
        discountAmount = (course.price * coupon.discountPercentage) / 100;
        couponUsed = coupon.code;
      }
    }

    const finalAmount = Math.max(0, course.price - discountAmount);

    // mock payment mode
    if (paymentMethod === 'mock') {
      const payment = await Payment.create({
        userId: req.user._id,
        courseId,
        amount: course.price,
        couponCode: couponUsed,
        discountAmount,
        finalAmount,
        paymentId: 'mock_' + Date.now(),
        orderId: 'mock_order_' + Date.now(),
        paymentStatus: 'pending',
        paymentMethod: 'mock'
      });

      return res.json({
        orderId: payment.orderId,
        paymentId: payment._id,
        amount: finalAmount,
        currency: 'INR',
        paymentMethod: 'mock'
      });
    }

    // razorpay mode
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const order = await razorpay.orders.create({
      amount: Math.round(finalAmount * 100),
      currency: 'INR'
    });

    const payment = await Payment.create({
      userId: req.user._id,
      courseId,
      amount: course.price,
      couponCode: couponUsed,
      discountAmount,
      finalAmount,
      orderId: order.id,
      paymentStatus: 'pending',
      paymentMethod: 'razorpay'
    });

    res.json({
      orderId: order.id,
      paymentId: payment._id,
      amount: finalAmount,
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID,
      paymentMethod: 'razorpay'
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/payments/verify
const verifyPayment = async (req, res, next) => {
  try {
    const { paymentId, razorpay_payment_id, razorpay_order_id, razorpay_signature, paymentMethod } = req.body;

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ message: 'payment record not found' });
    }

    // mock payment - just mark success
    if (paymentMethod === 'mock' || payment.paymentMethod === 'mock') {
      payment.paymentStatus = 'success';
      payment.paymentId = 'mock_pay_' + Date.now();
      await payment.save();

      // enroll student
      await Enrollment.create({
        userId: payment.userId,
        courseId: payment.courseId
      });

      return res.json({ message: 'payment successful, enrollment done', paymentStatus: 'success' });
    }

    // verify razorpay signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      payment.paymentStatus = 'failed';
      await payment.save();
      return res.status(400).json({ message: 'payment verification failed' });
    }

    payment.paymentStatus = 'success';
    payment.paymentId = razorpay_payment_id;
    await payment.save();

    // enroll student
    await Enrollment.create({
      userId: payment.userId,
      courseId: payment.courseId
    });

    res.json({ message: 'payment verified, enrollment done', paymentStatus: 'success' });
  } catch (err) {
    next(err);
  }
};

// GET /api/payments/history - student's own payments
const getPaymentHistory = async (req, res, next) => {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .populate('courseId', 'title thumbnail price')
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (err) {
    next(err);
  }
};

// GET /api/payments - admin only
const getAllPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find()
      .populate('userId', 'name email')
      .populate('courseId', 'title price')
      .sort({ createdAt: -1 });

    const totalRevenue = payments
      .filter(p => p.paymentStatus === 'success')
      .reduce((sum, p) => sum + p.finalAmount, 0);

    res.json({ payments, totalRevenue });
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, verifyPayment, getPaymentHistory, getAllPayments };
