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

function update(store, id, patch) {
  return store.update('payments', id, patch);
}

function remove(store, id) {
  return store.remove('payments', id);
}

module.exports = { create, get, list, byEnrollment, update, remove };
