import { PrismaClient } from "@prisma/client";

/**
 * Prisma client singleton.
 *
 * The whole app must keep working with NO env vars set (Sprint 0 behaviour):
 * API routes check `dbReady` first and return
 * `{ ok: false, reason: "db_not_configured" }` instead of touching the DB.
 * The client is constructed lazily and defensively so importing this module
 * never crashes a build or a page render when DATABASE_URL is absent.
 */
export const dbReady = Boolean(process.env.DATABASE_URL);

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient(): PrismaClient | null {
  try {
    return new PrismaClient();
  } catch {
    return null;
  }
}

export const prisma: PrismaClient =
  globalForPrisma.prisma ?? (createClient() as PrismaClient);

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}
