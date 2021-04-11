CREATE TABLE quiz_options (
  id BIGSERIAL PRIMARY KEY,
  question_id BIGINT NOT NULL REFERENCES quiz_questions(id),
  label TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT false
);
