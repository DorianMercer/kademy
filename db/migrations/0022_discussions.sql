CREATE TABLE discussions (
  id BIGSERIAL PRIMARY KEY,
  lesson_id BIGINT NOT NULL REFERENCES lessons(id),
  title TEXT NOT NULL,
  resolved BOOLEAN NOT NULL DEFAULT false
);
