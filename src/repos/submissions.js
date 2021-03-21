'use strict';

// Repository for `submissions`.
function create(store, data) {
  return store.insert('submissions', {
    assignment_id: data.assignment_id,
    student_id: data.student_id,
    points_awarded: data.points_awarded,
    late: data.late,
    submitted_on: data.submitted_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('submissions', id);
}

module.exports = { create, get };
