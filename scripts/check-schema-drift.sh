#!/usr/bin/env bash
# Schema drift check — SQL lineage vs prisma/schema.prisma.
#
# This repo's migration discipline is hand-written SQL (applied by hand
# to production), so the database's source of truth on the SQL side is
# a LINEAGE, not one file:
#
#   1. prisma/schema.sql                        (the original base schema)
#   2. prisma/migration-2026-11-03-trial.sql    (trial-model columns)
#   3. prisma/migrations-manual/*.sql           (in filename/date order)
#
# This script applies that lineage, in order, to a DISPOSABLE Postgres
# database, then asks Prisma to diff the result against
# prisma/schema.prisma:
#
#   npx prisma migrate diff --from-url "$DRIFT_DATABASE_URL" \
#       --to-schema-datamodel prisma/schema.prisma --exit-code
#
# Exit 0 = the SQL lineage and schema.prisma describe the same schema.
# Exit 2 = they have drifted; the diff is printed so the gap is visible.
# Any other non-zero exit = the check itself failed (bad URL, psql or
# Prisma error) — read the output.
#
# Required environment:
#   DRIFT_DATABASE_URL — connection URL of a Postgres database this
#   script may DESTROY and recreate (it drops the public schema).
#   Never point it at production or any database with data you keep.
#   CI provides a throwaway Postgres service container (see
#   .github/workflows/ci.yml, job "schema-drift").
#
# Manual live-database variant (read-only — checks whether the REAL
# production database still matches schema.prisma, applying nothing):
#
#   DATABASE_URL=<production url> npx prisma migrate diff \
#     --from-url "$DATABASE_URL" \
#     --to-schema-datamodel prisma/schema.prisma --exit-code
#
# Run that by hand after applying a manual migration to production: it
# is the proof the hand application landed the schema schema.prisma
# expects.

set -euo pipefail

cd "$(dirname "$0")/.."

if [ -z "${DRIFT_DATABASE_URL:-}" ]; then
  echo "DRIFT_DATABASE_URL is not set — see the header of this script." >&2
  exit 1
fi

echo "Resetting the scratch database…"
psql "$DRIFT_DATABASE_URL" -v ON_ERROR_STOP=1 -q \
  -c 'DROP SCHEMA public CASCADE; CREATE SCHEMA public;'

echo "Applying the SQL lineage…"
psql "$DRIFT_DATABASE_URL" -v ON_ERROR_STOP=1 -q -f prisma/schema.sql
psql "$DRIFT_DATABASE_URL" -v ON_ERROR_STOP=1 -q -f prisma/migration-2026-11-03-trial.sql
for f in prisma/migrations-manual/*.sql; do
  echo "  $f"
  psql "$DRIFT_DATABASE_URL" -v ON_ERROR_STOP=1 -q -f "$f"
done

echo "Diffing the applied lineage against prisma/schema.prisma…"
npx prisma migrate diff \
  --from-url "$DRIFT_DATABASE_URL" \
  --to-schema-datamodel prisma/schema.prisma \
  --exit-code

echo "No drift: the SQL lineage and schema.prisma agree."
