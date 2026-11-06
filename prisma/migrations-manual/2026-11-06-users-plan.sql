-- Nexvar Math Academy — child-profiles plan column (2026-11-06)
-- Adds the plan field to "users" ('student' | 'family' | NULL). The Stripe
-- webhook derives it from the subscription's price id and is its only
-- writer; NULL means "no subscription on file" (trial, comped, or manually
-- activated accounts). Safe to run once on the production database
-- (Supabase project hwdzpvdlfzaldagkrxuo).

ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "plan" TEXT;
