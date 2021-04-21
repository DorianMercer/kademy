'use strict';

// Repository for `certificates`.
function create(store, data) {
  return store.insert('certificates', {
    enrollment_id: data.enrollment_id,
    serial: data.serial,
    grade_pct: data.grade_pct,
    issued_on: data.issued_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('certificates', id);
}

function list(store) {
  return store.all('certificates');
}

function byEnrollment(store, enrollmentId) {
  return store.find('certificates', (c) => c.enrollment_id === enrollmentId);
}

function update(store, id, patch) {
  return store.update('certificates', id, patch);
}

function remove(store, id) {
  return store.remove('certificates', id);
}

module.exports = { create, get, list, byEnrollment, update, remove };
