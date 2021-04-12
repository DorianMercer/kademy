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

module.exports = { create, get };
