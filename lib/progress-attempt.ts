import { Prisma } from "@prisma/client";
import { prisma } from "./db";

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Missing fields on both sides of the pair identify an older client.
export function readAttempt(body: { attemptId?: unknown; studentId?: unknown } | null) {
  if (body?.attemptId === undefined && body?.studentId === undefined) return undefined;
  if (typeof body?.attemptId !== "string" || !UUID_V4.test(body.attemptId) ||
      typeof body.studentId !== "string" || !body.studentId) return null;
  return { id: body.attemptId.toLowerCase(), studentId: body.studentId };
}

export class AttemptConflict extends Error {}

// Retry serialization failures and a duplicate-attempt race, not arbitrary DB errors.
// Each retry re-reads committed state; failed transactions have no partial credit.
export async function writeProgress<T>(write: (tx: Prisma.TransactionClient) => Promise<T>) {
  for (let retry = 0; ; retry++) {
    try {
      return await prisma.$transaction(write, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
    } catch (error) {
      if (retry >= 2 || !(error instanceof Prisma.PrismaClientKnownRequestError) ||
          (error.code !== "P2034" && error.code !== "P2002")) throw error;
    }
  }
}
