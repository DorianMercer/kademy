CREATE TABLE submissions (
  id BIGSERIAL PRIMARY KEY,
  assignment_id BIGINT NOT NULL REFERENCES assignments(id),
  student_id BIGINT NOT NULL REFERENCES students(id),
  points_awarded NUMERIC NOT NULL DEFAULT 0,
  late BOOLEAN NOT NULL DEFAULT false,
  submitted_on DATE
);
