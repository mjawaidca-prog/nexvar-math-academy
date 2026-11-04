# Nexvar Math Academy — Sprint 0 Scaffold + Milestone 2

A real, building Next.js app shell for Nexvar Math Academy, built against the design
handoff (`../README.md`) and the verified Alberta Grade 6 curriculum (`../curriculum/`).
Sprint 0 = shell + static pages + **the complete real U04 Fractions unit (all 11
lessons + Quiz A + Quiz B)**. Units U01–U03 are now wired in the same way —
**U01–U04 fully playable: 32 lessons, 4 units × Quiz A/B, with progress
saving on every unit**. Milestone 2 (below) adds the database layer,
progress persistence and an env-gated Clerk auth scaffold. No payments yet —
that is a later phase by design.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (verified passing at Sprint 0)
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 (tokens in
`app/globals.css` via `@theme`) · Fonts: Bricolage Grotesque (display) + Plus Jakarta
Sans (body) via `next/font/google` · Prisma 6 + PostgreSQL (Neon) and Clerk 7
(both Milestone 2, both env-gated — see below).

## What is REAL vs MOCKED

**Real content**
- U04's 11 lessons (ids, titles, outcome codes) — `data/u04.ts`, from
  `../curriculum/UNIT-LESSON-MAP-v0.2.md`
- Lesson F1 in full: learning goal, the 4 vocabulary terms, explanation, worked
  example, fraction-bar + 0–2 number-line visual model (SVG) — `/learn/u04/f1`
- **All 11 U04 lessons are openable and playable**: every lesson page renders its
  real goal, vocabulary, and Template v2 teaching cycle (worked example →
  self-explanation check → paired problem → faded completion) —
  `/learn/u04/<lessonId>`; every lesson's 10 scored practice items (answers,
  accepted equivalents, 3-rung hint ladders, gate flags, misconception feedback)
  are playable — `/practice/<lessonId>`, indexed at `/practice`. Lesson data
  lives in `data/lessons/` with the registry at `data/lessons/index.ts`.
- U04 Quiz A (10 items, no hints, gates Q8/Q9, badge "Fractions") — `/quiz/u04`
- U04 Quiz B, the parallel retake form (10 items, no hints, same gates) —
  `/quiz/u04/retake`
- **All 21 U01–U03 lessons are openable and playable** the same way: lesson
  pages at `/learn/<unitId>/<lessonId>` (goal, vocabulary, Template v2
  teaching cycle), practice at `/practice/<unitId>/<lessonId>`, indexed at
  `/practice` and grouped by unit. Unit data lives in `data/u01/`, `data/u02/`,
  `data/u03/` with the shared registry at `data/catalog.ts`. U01 Integers &
  Number Operations (9 lessons, badge "Integers"), U02 Factors, Primes &
  Exponents (6 lessons, badge "Factors & Primes"), U03 Decimal Operations
  (6 lessons, badge "Decimals")
- U01–U03 Quiz A + parallel Quiz B for each unit (10 items each, no hints,
  gates from the item flags, unit badge) — `/quiz/<unitId>` and
  `/quiz/<unitId>/retake`. Progress saving (Milestone 2 API) covers all four
  units: practice posts `lessonSlug` = lesson id (e.g. `u01-1`) and
  `unitSlug` = unit id; quizzes post per unit + form
- The full Grade 6 map: all 10 units with outcome codes and lesson counts; every
  U01–U04 lesson row links to its lesson page and practice set — `/grades/6`
- Design tokens, pricing (CAD $19/$34/$49), and screen layouts from the handoff

**Mocked / placeholder**
- Remaining decorative dashboard numbers (continue-learning %, weekly goal,
  badges, review queue, parent stats) and the demo student "Ava, Grade 6 ·
  Alberta". Milestone 2 made XP, streak, lessons mastered and quiz results
  real (see below); the lesson progress rails (U04's `ProgressRail`, the
  generic `UnitProgressRail` for U01–U03) read saved progress when the DB is
  configured and fall back to position-in-unit when it is not
- Lesson video (placeholder panel on F1; generic lesson pages render the teaching
  cycle as text — worked examples describe their bar + number-line models in words;
  interactive visual models arrive with the visual-model phase)
- Live classes (a Phase-6 explainer page), Teacher Studio (sidebar card only)
- AI Tutor chat (static seeded F1 conversation + static parent controls)
- Scratchpad (grid placeholder), diagnostic (preview button)
- Practice/quiz saving is wired to the Milestone 2 API (below) but only
  persists once a real DATABASE_URL is configured on the deployment

## Routes

| Route | What |
|---|---|
| `/` | Marketing home (README §7.1) |
| `/grades` | Province + grade selector (§7.2) |
| `/grades/6` | Grade 6 curriculum map, U04 expanded (§7.3) |
| `/dashboard` | Student dashboard, Continue Learning = F1 (§7.5) |
| `/learn/u04/f1` | Lesson page — real F1 v2 content, 4 tabs (§7.6) |
| `/learn/u04/[lessonId]` | Generic lesson page for F2–F11: goal, vocab, teaching cycle |
| `/learn/[unitId]/[lessonId]` | Generic lesson page for U01–U03 (21 lessons): goal, vocab, teaching cycle |
| `/practice` | Practice index — all 32 U01–U04 lesson practice sets, grouped by unit |
| `/practice/[lessonId]` | Interactive U04 practice per lesson: hints, checking, mastery (§7.7) |
| `/practice/[unitId]/[lessonId]` | Interactive U01–U03 practice per lesson: hints, checking, mastery |
| `/quiz/u04` | Quiz A taking flow, no hints (§7.8) |
| `/quiz/u04/retake` | Quiz B — parallel retake form, no hints |
| `/quiz/[unitId]` | U01–U03 Quiz A taking flow, no hints, unit badge |
| `/quiz/[unitId]/retake` | U01–U03 Quiz B — parallel retake form, no hints |
| `/ai-tutor` | Maple chat UI + parent controls (§7.9) |
| `/live` | Live Learning placeholder (Phase 6) |
| `/parent` | Parent dashboard (§7.11) |
| `/sign-in` | Clerk `<SignIn/>` when keys are set; guest-mode explainer otherwise |
| `/api/progress` | GET — progress summary for the cookie student (dynamic) |
| `/api/progress/practice` | POST — record a practice set, upsert lesson progress, XP + streak |
| `/api/progress/quiz` | POST — record a quiz result (form A/B) |

## Milestone 2 — database, progress persistence, auth scaffold

**What is real now**
- Prisma schema (`prisma/schema.prisma`) adapted from handoff §11: `User`,
  `Student`, `LessonProgress`, `PracticeSession`, `QuizResult`. Content stays
  in code, so progress references lessons/units by slug (`f1`…`f11`, `u04`;
  `u01-1`…`u03-6`, `u01`…`u03`), not foreign keys. The equivalent SQL is in **`prisma/schema.sql`** — apply it
  in the Neon SQL editor to create the tables (no migration history needed).
- API routes under `/api/progress*` (see table). Finishing any practice set or
  quiz POSTs its result (fire-and-forget from `QuestionRunner`'s `onComplete`);
  practice updates the lesson's best score, attempt count and status
  (`mastered` = ≥80% **and** both gate questions), awards 10 XP per correct
  answer, and advances the daily streak. The dashboard tiles and the lesson
  progress rail read the same summary via `lib/useProgress.ts` and fall back
  to the mocked/position display when no data loads.
- **Graceful fallback:** with no `DATABASE_URL` set, every progress route
  returns `{ ok: false, reason: "db_not_configured" }` with HTTP 200 and the
  app behaves exactly as in Sprint 0. The app builds and runs with **no env
  vars at all**.
- Clerk scaffold (env-gated by `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`): when the
  key is set, the app mounts `ClerkProvider` + `clerkMiddleware` (no routes
  protected yet) and `/sign-in` renders the real Clerk sign-in; without it,
  `/sign-in` explains guest mode. See `.env.example`.

**How progress identity works today**
- There are no accounts yet. A student is an anonymous device identity: the
  `mm_student` cookie (random uuid, 1 year) maps to a `Student` row's
  `anonKey`. Progress survives reloads on the same device/browser.
- `User.clerkId` and `Student.userId` exist as the link fields. When Clerk
  sign-in is switched on, the anonymous row will be linked to the Clerk user
  so device progress carries into the account — the merge logic itself is a
  later milestone, not implemented yet.

**What Muhammad must supply to switch it on**
1. **Neon `DATABASE_URL`** — being provisioned separately (pooled connection
   string). Set it in the Vercel project env, apply `prisma/schema.sql` in
   the Neon console, redeploy. Nothing else changes — the UI lights up with
   real progress automatically.
2. **Clerk keys** — from his Clerk account (clerk.com): the publishable key
   and secret key for this app, set as `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   and `CLERK_SECRET_KEY`. Until then the scaffold stays dormant.

## Next steps (deferred, in launch-plan order)

1. ~~Auth scaffold (Clerk)~~ — DONE in Milestone 2 (env-gated, unprotected);
   next: role onboarding + linking anon progress to accounts
2. ~~Prisma + PostgreSQL schema~~ — DONE in Milestone 2; remaining: seed import
   of the 69-lesson tracker when content moves to the DB
3. ~~Author F2–F11 content files into `data/`~~ — DONE: all U04 lessons + Quiz B
   are wired and playable (see above). ~~Wire U01–U03~~ — DONE: all 21 lessons
   + Quiz A/B per unit are playable via the generic `[unitId]` routes and
   `data/catalog.ts`. Next content: units U05–U10.
4. AI tutor: streaming endpoint, hint-ladder integration, session persistence
5. Stripe subscriptions + entitlement gating (paid launch)
6. Live classes (Mux), Teacher Studio, PDF parent reports
