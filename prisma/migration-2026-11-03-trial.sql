-- Nexvar Math Academy — trial & subscription fields (2026-11-03)
-- Adds the trial-model columns to "users". Safe to run once on the
-- production database (Supabase project hwdzpvdlfzaldagkrxuo).

ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "trial_ends_at" TIMESTAMP(3);
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "subscription_status" TEXT NOT NULL DEFAULT 'trialing';
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "stripe_customer_id" TEXT;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "stripe_subscription_id" TEXT;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "current_period_end" TIMESTAMP(3);

-- Backfill: any existing account without a trial end gets 30 days from its
-- creation date (at launch this is only the proof/test row).
UPDATE "users"
SET "trial_ends_at" = "created_at" + INTERVAL '30 days'
WHERE "trial_ends_at" IS NULL;
