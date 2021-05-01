'use strict';

// Repository for `coupons`.
function create(store, data) {
  return store.insert('coupons', {
    course_id: data.course_id,
    code: data.code,
    percent_off: data.percent_off,
    max_redemptions: data.max_redemptions,
    times_redeemed: data.times_redeemed,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('coupons', id);
}

function list(store) {
  return store.all('coupons');
}

module.exports = { create, get, list };
