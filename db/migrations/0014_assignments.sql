CREATE TABLE assignments (
  id BIGSERIAL PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES courses(id),
  category_id BIGINT NOT NULL REFERENCES assignment_categories(id),
  title TEXT NOT NULL,
  points NUMERIC NOT NULL DEFAULT 100,
  late_penalty_pct NUMERIC NOT NULL DEFAULT 0,
  due_on DATE
);
