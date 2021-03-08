'use strict';

// Repository for `prerequisites`.
function create(store, data) {
  return store.insert('prerequisites', {
    course_id: data.course_id,
    requires_course_id: data.requires_course_id,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('prerequisites', id);
}

module.exports = { create, get };
