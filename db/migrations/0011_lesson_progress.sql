CREATE TABLE lesson_progress (
  id BIGSERIAL PRIMARY KEY,
  enrollment_id BIGINT NOT NULL REFERENCES enrollments(id),
  lesson_id BIGINT NOT NULL REFERENCES lessons(id),
  completed BOOLEAN NOT NULL DEFAULT false,
  seconds_watched INT NOT NULL DEFAULT 0,
  UNIQUE (enrollment_id, lesson_id)
);
