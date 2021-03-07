CREATE TABLE prerequisites (
  course_id BIGINT NOT NULL REFERENCES courses(id),
  requires_course_id BIGINT NOT NULL REFERENCES courses(id),
  PRIMARY KEY (course_id, requires_course_id)
);
