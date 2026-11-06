-- Nexvar Math Academy — Maple tutor daily usage table (2026-11-06)
-- One row per student per UTC day counting /api/tutor exchanges, backing
-- the server-side per-student daily message cap (TUTOR_DAILY_LIMIT,
-- default 50). The "day" column holds the UTC YYYY-MM-DD key from
-- lib/progress.ts utcDateKey. Safe to run once on the production database
-- (Supabase project hwdzpvdlfzaldagkrxuo).

CREATE TABLE IF NOT EXISTS "tutor_daily_usage" (
    "id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "tutor_daily_usage_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "tutor_daily_usage_student_id_day_key"
    ON "tutor_daily_usage"("student_id", "day");

ALTER TABLE "tutor_daily_usage"
    ADD CONSTRAINT "tutor_daily_usage_student_id_fkey"
    FOREIGN KEY ("student_id") REFERENCES "students"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
