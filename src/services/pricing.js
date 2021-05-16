'use strict';

const coupons = require('../repos/coupons');

// Apply a coupon to a price (integer cents), respecting redemption caps.
function priceWithCoupon(course, coupon) {
  const base = Number(course.price_cents);
  if (!coupon) return base;
  if (coupon.max_redemptions != null && Number(coupon.times_redeemed) >= Number(coupon.max_redemptions)) return base;
  const off = Math.round(base * (Number(coupon.percent_off) / 100));
  return Math.max(0, base - off);
}

function resolve(store, code) {
  return code ? coupons.byCode(store, code) : null;
}

module.exports = { priceWithCoupon, resolve };
