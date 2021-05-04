'use strict';

// Repository for `payments`.
function create(store, data) {
  return store.insert('payments', {
    enrollment_id: data.enrollment_id,
    amount_cents: data.amount_cents,
    coupon_id: data.coupon_id,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payments', id);
}

function list(store) {
  return store.all('payments');
}

function byEnrollment(store, enrollmentId) {
  return store.find('payments', (p) => p.enrollment_id === enrollmentId);
}

module.exports = { create, get, list, byEnrollment };
