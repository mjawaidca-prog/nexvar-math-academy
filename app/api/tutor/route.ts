import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";
import { accessStateFor } from "@/lib/access";
import { utcDateKey } from "@/lib/progress";
import {
  callTutor,
  tutorConfigured,
  type TutorContext,
  type TutorMessage,
  type TutorSettings,
} from "@/lib/tutor";

/**
 * Maple, the AI Math Coach — one exchange per POST.
 *
 * Access mirrors the lesson locks: trialing / active / comped accounts chat
 * freely; guests get a taste (the same spirit as the taste lessons) under a
 * tighter rate limit; expired accounts are asked to subscribe, exactly like
 * a locked lesson. House style: HTTP 200 with an ok flag, never a crash.
 *
 * Abuse control is deliberately simple for v1: a per-identity sliding
 * window held in instance memory (best effort on serverless — it bounds
 * bursts and runaway loops, which is what it exists for), plus hard caps
 * on history length and message size before anything reaches the provider.
 * Signed-in students additionally get a server-side daily message cap
 * (TUTOR_DAILY_LIMIT, default 50) counted in tutor_daily_usage; the cap
 * fails open if the database is unavailable.
 */

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT_ACCOUNT = 40;
const LIMIT_GUEST = 8;
const hits = new Map<string, number[]>();

function rateLimited(identity: string, limit: number): boolean {
  const now = Date.now();
  const list = (hits.get(identity) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(identity, list);
  return list.length > limit;
}

function cleanMessages(raw: unknown): TutorMessage[] | null {
  if (!Array.isArray(raw)) return null;
  const out: TutorMessage[] = [];
  for (const m of raw.slice(-12)) {
    if (
      m &&
      typeof m === "object" &&
      (m as TutorMessage).role &&
      ((m as TutorMessage).role === "user" || (m as TutorMessage).role === "assistant") &&
      typeof (m as TutorMessage).content === "string"
    ) {
      const content = (m as TutorMessage).content.trim().slice(0, 2000);
      if (content) out.push({ role: (m as TutorMessage).role, content });
    }
  }
  if (out.length === 0 || out[out.length - 1].role !== "user") return null;
  return out;
}

export async function POST(req: NextRequest) {
  await headers();
  if (!tutorConfigured()) {
    return NextResponse.json({ ok: false, reason: "tutor_unconfigured" });
  }

  let body: {
    messages?: unknown;
    settings?: Partial<TutorSettings>;
    context?: TutorContext;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" });
  }
  const messages = cleanMessages(body.messages);
  if (!messages) {
    return NextResponse.json({ ok: false, reason: "bad_request" });
  }
  const settings: TutorSettings = {
    hintFirst: body.settings?.hintFirst !== false,
    neverShowAnswer: body.settings?.neverShowAnswer !== false,
  };
  const ctxIn = (body.context ?? {}) as TutorContext;
  const context: TutorContext = {
    unitLabel: typeof ctxIn.unitLabel === "string" ? ctxIn.unitLabel.slice(0, 120) : undefined,
    lessonTitle: typeof ctxIn.lessonTitle === "string" ? ctxIn.lessonTitle.slice(0, 200) : undefined,
    question: typeof ctxIn.question === "string" ? ctxIn.question.slice(0, 600) : undefined,
    hints: Array.isArray(ctxIn.hints)
      ? ctxIn.hints.filter((h): h is string => typeof h === "string").slice(0, 3).map((h) => h.slice(0, 400))
      : undefined,
  };

  // Identity + access. Without a database we cannot resolve accounts, so
  // everyone is treated as a guest (taste limits) rather than failing.
  let identity = "guest";
  let limit = LIMIT_GUEST;
  let signedInStudentId: string | null = null;
  if (dbReady) {
    try {
      const { user, student } = await getAccessContext(req);
      if (user) {
        if (accessStateFor(user) === "expired") {
          return NextResponse.json({ ok: false, reason: "subscription" });
        }
        identity = `user:${user.id}`;
        limit = LIMIT_ACCOUNT;
        signedInStudentId = student.id;
      }
    } catch {
      // Resolution failed — fall through as guest; the tutor still helps.
    }
  }
  if (identity === "guest") {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) identity = `guest:${ip}`;
  }
  if (rateLimited(identity, limit)) {
    return NextResponse.json({ ok: false, reason: "rate_limited" });
  }

  // Server-side daily cap for signed-in students (guests keep the rate
  // limit only). Fail open: a database hiccup must never silence Maple,
  // matching this route's no-DB behaviour everywhere else.
  if (signedInStudentId) {
    const dailyCap = Number(process.env.TUTOR_DAILY_LIMIT) || 50;
    try {
      const day = utcDateKey(new Date());
      const usage = await prisma.tutorDailyUsage.findUnique({
        where: { studentId_day: { studentId: signedInStudentId, day } },
      });
      if ((usage?.count ?? 0) >= dailyCap) {
        return NextResponse.json({ ok: false, reason: "daily_limit" });
      }
      await prisma.tutorDailyUsage.upsert({
        where: { studentId_day: { studentId: signedInStudentId, day } },
        create: { studentId: signedInStudentId, day, count: 1 },
        update: { count: { increment: 1 } },
      });
    } catch {
      // DB unavailable — treat as no cap and proceed to the provider.
    }
  }

  const result = await callTutor(messages, settings, context);
  if (!result.ok) {
    return NextResponse.json({ ok: false, reason: result.reason });
  }
  return NextResponse.json({ ok: true, reply: result.reply });
}
