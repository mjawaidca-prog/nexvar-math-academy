-- Spaced Review round (2026-11-11): per-question spaced repetition.
-- Mirrors prisma/schema.prisma model ReviewItem (table review_items).
-- One row per (student, lesson, item) the student has missed in
-- practice; the row walks the stage ladder +1d / +3d / +7d / +21d as
-- review answers come in correct, resets to stage 0 on a miss, and is
-- deleted when the final stage is cleared.
-- Idempotent: safe to run more than once.

CREATE TABLE IF NOT EXISTS review_items (
  id text PRIMARY KEY,
  student_id text NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson_slug text NOT NULL,
  unit_slug text NOT NULL,
  item_index integer NOT NULL,
  stage integer NOT NULL DEFAULT 0,
  due_date date NOT NULL,
  last_result boolean,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS review_items_student_lesson_item_key
  ON review_items(student_id, lesson_slug, item_index);

CREATE INDEX IF NOT EXISTS review_items_student_due_idx
  ON review_items(student_id, due_date);
