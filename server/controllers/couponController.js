const Coupon = require('../models/Coupon');

// POST /api/coupons - admin only
const createCoupon = async (req, res, next) => {
  try {
    const { code, discountPercentage, expiryDate, active } = req.body;

    if (!code || !discountPercentage || !expiryDate) {
      return res.status(400).json({ message: 'code, discount and expiry date are required' });
    }

    const coupon = await Coupon.create({ code, discountPercentage, expiryDate, active });
    res.status(201).json(coupon);
  } catch (err) {
    next(err);
  }
};

// GET /api/coupons - admin only
const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (err) {
    next(err);
  }
};

// PUT /api/coupons/:id - admin only
const updateCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) {
      return res.status(404).json({ message: 'coupon not found' });
    }

    const fields = ['code', 'discountPercentage', 'expiryDate', 'active'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        coupon[field] = req.body[field];
      }
    });

    await coupon.save();
    res.json(coupon);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/coupons/:id - admin only
const deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) {
      return res.status(404).json({ message: 'coupon not found' });
    }

    await coupon.deleteOne();
    res.json({ message: 'coupon deleted' });
  } catch (err) {
    next(err);
  }
};

// POST /api/coupons/validate
const validateCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: 'coupon code is required' });
    }

    const coupon = await Coupon.findOne({ code: code.toUpperCase() });

    if (!coupon) {
      return res.status(404).json({ message: 'invalid coupon code' });
    }

    if (!coupon.active) {
      return res.status(400).json({ message: 'coupon is not active' });
    }

    if (new Date(coupon.expiryDate) < new Date()) {
      return res.status(400).json({ message: 'coupon has expired' });
    }

    res.json({
      valid: true,
      discountPercentage: coupon.discountPercentage,
      code: coupon.code
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createCoupon, getCoupons, updateCoupon, deleteCoupon, validateCoupon };
