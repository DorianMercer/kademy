'use strict';

// Repository for `instructors`.
function create(store, data) {
  return store.insert('instructors', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    headline: data.headline,
    bio: data.bio,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('instructors', id);
}

module.exports = { create, get };
