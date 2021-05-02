'use strict';

// Repository for `discussion_posts`.
function create(store, data) {
  return store.insert('discussion_posts', {
    discussion_id: data.discussion_id,
    author: data.author,
    body: data.body,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('discussion_posts', id);
}

function list(store) {
  return store.all('discussion_posts');
}

function byDiscussion(store, discussionId) {
  return store.find('discussion_posts', (p) => p.discussion_id === discussionId);
}

function update(store, id, patch) {
  return store.update('discussion_posts', id, patch);
}

function remove(store, id) {
  return store.remove('discussion_posts', id);
}

module.exports = { create, get, list, byDiscussion, update, remove };
