'use strict';

// Repository for `courses`.
function create(store, data) {
  return store.insert('courses', {
    org_id: data.org_id,
    category_id: data.category_id,
    instructor_id: data.instructor_id,
    title: data.title,
    slug: data.slug,
    level: data.level,
    price_cents: data.price_cents,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('courses', id);
}

function list(store) {
  return store.all('courses');
}

function byOrg(store, orgId) {
  return store.find('courses', (c) => c.org_id === orgId);
}

function byCategory(store, categoryId) {
  return store.find('courses', (c) => c.category_id === categoryId);
}

function byInstructor(store, instructorId) {
  return store.find('courses', (c) => c.instructor_id === instructorId);
}

function update(store, id, patch) {
  return store.update('courses', id, patch);
}

function remove(store, id) {
  return store.remove('courses', id);
}

module.exports = { create, get, list, byOrg, byCategory, byInstructor, update, remove };
