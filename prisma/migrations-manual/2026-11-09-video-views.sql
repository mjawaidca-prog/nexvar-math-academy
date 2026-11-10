-- Watch & Learn pilot (2026-11-09): completed-view log for lesson videos.
-- Mirrors prisma/schema.prisma model VideoView (table video_views).
-- Idempotent: safe to run more than once.

CREATE TABLE IF NOT EXISTS video_views (
  id text PRIMARY KEY,
  student_id text NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson_slug text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS video_views_lesson_slug_idx ON video_views(lesson_slug);
