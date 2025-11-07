const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  discount: {
    type: Number,
    required: true
  }, // e.g., 10 for 10%
  isActive: {
    type: Boolean,
    default: true
  },
  expiresAt: {
    type: Date
  },
  minOrderValue: {
    type: Number,
    default: 0
  } // Minimum cart value to apply
});

module.exports = mongoose.model("Coupon", couponSchema);
