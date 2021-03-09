CREATE TABLE assignment_categories (
  id BIGSERIAL PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES courses(id),
  name TEXT NOT NULL,
  weight_pct NUMERIC NOT NULL DEFAULT 0,
  drop_lowest INT NOT NULL DEFAULT 0
);
