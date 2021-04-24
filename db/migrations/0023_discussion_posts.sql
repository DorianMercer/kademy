CREATE TABLE discussion_posts (
  id BIGSERIAL PRIMARY KEY,
  discussion_id BIGINT NOT NULL REFERENCES discussions(id),
  author TEXT NOT NULL,
  body TEXT NOT NULL
);
