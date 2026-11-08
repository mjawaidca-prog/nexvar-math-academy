-- Nexvar Math Academy — teacher version week 1 (2026-11-08)
-- Classes, enrollments, assignments. Safe to run once on the production
-- database (Supabase project hwdzpvdlfzaldagkrxuo).

CREATE TABLE IF NOT EXISTS "classes" (
  "id" TEXT NOT NULL,
  "teacher_id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "grade" INTEGER,
  "code" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "classes_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "classes_code_key" ON "classes"("code");

CREATE TABLE IF NOT EXISTS "class_enrollments" (
  "id" TEXT NOT NULL,
  "class_id" TEXT NOT NULL,
  "student_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "class_enrollments_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "class_enrollments_class_id_student_id_key"
  ON "class_enrollments"("class_id", "student_id");

CREATE TABLE IF NOT EXISTS "assignments" (
  "id" TEXT NOT NULL,
  "class_id" TEXT NOT NULL,
  "kind" TEXT NOT NULL,
  "unit_slug" TEXT NOT NULL,
  "lesson_slug" TEXT,
  "quiz_form" TEXT,
  "due_date" TIMESTAMP(3),
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "assignments_pkey" PRIMARY KEY ("id")
);

DO $$ BEGIN
  ALTER TABLE "classes" ADD CONSTRAINT "classes_teacher_id_fkey"
    FOREIGN KEY ("teacher_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "class_enrollments" ADD CONSTRAINT "class_enrollments_class_id_fkey"
    FOREIGN KEY ("class_id") REFERENCES "classes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "class_enrollments" ADD CONSTRAINT "class_enrollments_student_id_fkey"
    FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "assignments" ADD CONSTRAINT "assignments_class_id_fkey"
    FOREIGN KEY ("class_id") REFERENCES "classes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
