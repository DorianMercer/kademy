CREATE TABLE lessons (
  id BIGSERIAL PRIMARY KEY,
  module_id BIGINT NOT NULL REFERENCES modules(id),
  title TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'video',
  duration_seconds INT NOT NULL DEFAULT 0,
  position INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true
);
