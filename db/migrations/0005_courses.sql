CREATE TABLE courses (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  category_id BIGINT REFERENCES categories(id),
  instructor_id BIGINT NOT NULL REFERENCES instructors(id),
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'beginner',
  price_cents BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft'
);
