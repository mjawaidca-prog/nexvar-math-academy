-- Nexvar Math Academy — iOS in-app purchase entitlement columns (2026-12-16)
--
-- Apple rejected the login-only iOS shell under Guideline 3.1.1, so the
-- app sells Student/Family through StoreKit with RevenueCat verifying
-- receipts. The RevenueCat webhook (app/api/iap/revenuecat) writes the
-- same subscription_status / plan / current_period_end fields the
-- Stripe webhook writes, plus these additive columns:
--
--   entitlement_source            'stripe' | 'apple' | 'comped' | NULL
--                                 (trial / never subscribed). Read by the
--                                 double-billing guards: Stripe-active
--                                 hides the IAP paywall, Apple-active
--                                 blocks Stripe checkout.
--   apple_original_transaction_id App Store original transaction id of
--                                 the bound subscription (restore/support).
--   revenuecat_app_user_id        RevenueCat app_user_id bound to this
--                                 account (the Academy user id itself).
--   iap_billing_issue_at          Set while an Apple renewal is in its
--                                 billing grace period; access is kept.
--
-- Additive only; no backfill needed (lib/access.ts infers the source
-- for pre-existing rows from stripe_subscription_id / comped status).
-- Safe to run once on the production database (Supabase project
-- hwdzpvdlfzaldagkrxuo) BEFORE the RevenueCat webhook goes live —
-- until then this file is not applied anywhere.
-- Keeps prisma/schema.prisma and the SQL lineage in agreement
-- (scripts/check-schema-drift.sh).

ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "entitlement_source" TEXT;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "apple_original_transaction_id" TEXT;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "revenuecat_app_user_id" TEXT;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "iap_billing_issue_at" TIMESTAMP(3);

CREATE INDEX IF NOT EXISTS "users_entitlement_source_idx"
  ON "users" ("entitlement_source");
