import { CURRICULUM } from "./curriculum";
import {
  US_PLACEMENTS,
  US_GAP_STANDARDS,
  US_PARTIAL_STANDARDS,
  US_CODE_DOMAIN,
  type USPlacement,
} from "./us-placements";
import { BC_ONLY_UNITS, bcGradeParamOfUnit } from "@/data/bccatalog";
import { US_ONLY_LESSON_CC, US_ONLY_UNITS } from "@/data/uscatalog";
import { resolveLessonTitle } from "./variants";

/**
 * US catalogue views (US-0, 2026-11-15) — VIEWS over the existing
 * curriculum registry, never copies, on the BC pattern (lib/bc.ts).
 * Each placed lesson (audit class A/B, lib/us-placements.ts) is
 * grouped under its primary CCSS domain inside its US grade — or,
 * for high school, inside its COURSE (Decision 4: Algebra I and
 * Geometry, assembled across the Alberta grades; grade labels would
 * misplace the band). Algebra II placements are held (Decision 7)
 * and excluded here. Class C lessons have no CCSS home and are
 * absent. So are the 13 duplicate lessons dropped per HS-ASSEMBLY
 * (US_DROPPED_LESSONS below): the US catalogue keeps one copy of
 * each topic Alberta teaches twice. Lessons link to the /us routes, the region-aware rendering
 * path where the US text-variant layer (lib/variants.ts) resolves —
 * progress is still keyed by lesson id, so there is one progress
 * record per lesson in every region.
 */

/**
 * US-only lesson placements (integrated 2026-11-15). The 624-lesson
 * audit CSV predates the US gap units, so lib/us-placements.ts (which
 * is generated from that CSV) has no rows for them. Their placements
 * are synthesized here from data/uscatalog.ts US_ONLY_LESSON_CC —
 * the same pattern BC used for BC-only lessons (a per-lesson source
 * of record beside the generated placements). Domain comes from the
 * primary code via US_CODE_DOMAIN; the one code the audit map never
 * carried (HSF-IF.C.7a — it was a gap standard cited by no placed
 * lesson) is supplemented below rather than editing the generated
 * file. Class is "A": the lessons were authored at this grade/course
 * for these standards.
 */
const US_ONLY_CODE_DOMAIN: Record<string, string> = {
  "HSF-IF.C.7a": "Functions — Interpreting Functions",
};

function buildUSOnlyPlacements(): Record<string, USPlacement> {
  const out: Record<string, USPlacement> = {};
  for (const [lessonId, cc] of Object.entries(US_ONLY_LESSON_CC)) {
    const isCourse = cc.grade === "algebra1" || cc.grade === "geometry";
    const domains = [
      ...new Set(
        cc.codes.map(
          (c) => US_CODE_DOMAIN[c] ?? US_ONLY_CODE_DOMAIN[c] ?? "Other",
        ),
      ),
    ];
    out[lessonId] = {
      grade: isCourse ? null : cc.grade,
      course: isCourse ? cc.grade : null,
      domain: domains[0],
      domains,
      codes: cc.codes,
      cls: "A",
    };
  }
  return out;
}

export const US_ONLY_PLACEMENTS: Record<string, USPlacement> =
  buildUSOnlyPlacements();

/**
 * Duplicate drops (HS-ASSEMBLY.md, "Duplicates — identified pairs
 * and keep-one recommendations", US-3, 2026-11-15). Alberta teaches
 * its core algebra twice (Grade 9 and Math 10C) and its right-
 * triangle trigonometry twice (10C and 10-3); CCSS teaches each
 * topic once, so the US catalogue keeps ONE copy of each duplicate
 * pair. The 13 dropped lessons are removed from US_ALL_PLACEMENTS
 * below, so every US consumer (catalogue views, /us index counts,
 * the /curriculum/us standards map, and the /us learn/practice/quiz
 * routes, which all resolve through US_ALL_PLACEMENTS /
 * usGradeParamOfLesson) treats them exactly like unplaced (class C)
 * lessons. The lessons themselves are untouched and remain fully
 * available in the Alberta and BC catalogues; progress is keyed by
 * lesson id and unaffected. Value = the kept counterpart.
 *
 * Deliberate partial overlaps KEPT (not in this map): pair 7 —
 * g9u03-6 (difference-of-squares half) ≈ c10u06-6 (a != 1 factoring
 * is new content; the overlap is built-in review); the watch pairs
 * c10u07-3 (slope as technique) / g9u07-2 (slope as rate in context)
 * and g9u07-3 / c10u07-7 (domain and range, complementary notation).
 * Pair 12 (g9u01-1 ≈ classification half of c10u04-5) is resolved by
 * pair 11's drop of c10u04-5.
 */
export const US_DROPPED_LESSONS: Record<string, string> = {
  // Algebra I — drop the 10C copy; the G9 unit is the coherent
  // in-course sequence (pairs 1–6).
  "c10u06-1": "g9u03-3", // monomial × polynomial (pair 1)
  "c10u06-2": "g9u03-4", // binomial × binomial (pair 2)
  "c10u06-3": "g9u03-4", // polynomial × polynomial (pair 3)
  "c10u06-4": "g9u03-5", // factoring out a common factor (pair 4)
  "c10u06-5": "g9u03-6", // factoring x^2 + bx + c (pair 5)
  "c10u06-8": "g9u03-7", // factoring clinic (pair 6)
  // US Grade 8 — drop the 10C copy; keep the G9 lessons (pairs 8–11).
  "c10u05-1": "g9u02-1", // exponent laws I, 8.EE.A.1 (pair 8)
  "c10u05-2": "g9u02-2", // powers of powers; zero exponent (pair 9)
  "c10u05-3": "g9u02-2", // negative exponents (pair 10)
  "c10u04-5": "g9u01-3", // classifying and ordering real numbers (pair 11)
  // Geometry — drop the 10-3 copy; keep the 10C trigonometry
  // sequence (pairs 13–15).
  "t3u07-1": "c10u03-1", // ratios from similar right triangles (pair 13)
  "t3u07-2": "c10u03-2", // finding a side (pair 14)
  "t3u07-3": "c10u03-3", // finding an angle (pair 15)
};

function buildAllPlacements(): Record<string, USPlacement> {
  const out: Record<string, USPlacement> = {
    ...US_PLACEMENTS,
    ...US_ONLY_PLACEMENTS,
  };
  for (const id of Object.keys(US_DROPPED_LESSONS)) delete out[id];
  return out;
}

/** Every US placement: the audit's 552 + the US-only gap lessons,
 *  minus the 13 HS-ASSEMBLY duplicate drops above. */
export const US_ALL_PLACEMENTS: Record<string, USPlacement> =
  buildAllPlacements();

export interface USLessonEntry {
  id: string;
  code: string;
  title: string;
  /** /us route for this lesson (variant-aware rendering path). */
  href: string;
  /** Source line the lesson comes from ("Grade 6", "Grade 10C", "BC"…). */
  sourceGrade: string;
  /** CCSS standard codes the audit cited for this lesson. */
  codes: string[];
  /** Audit class: "A" same grade, "B" re-bucketed. */
  cls: "A" | "B";
}

export interface USUnitView {
  /** The CCSS domain (verbatim domain name). */
  domain: string;
  title: string;
  lessons: USLessonEntry[];
  /** Always null in the US view: quizzes belong to a lesson's source
   *  unit (one quiz, one record) and are linked from lesson pages. */
  quizHref: null;
}

export interface USGradeView {
  /** "1".."8" | "algebra1" | "geometry" */
  grade: string;
  label: string;
  units: USUnitView[];
  lessonCount: number;
}

export const US_GRADE_ORDER = [
  "1", "2", "3", "4", "5", "6", "7", "8", "algebra1", "geometry",
] as const;

export const US_GRADE_LABELS: Record<string, string> = {
  "1": "Grade 1",
  "2": "Grade 2",
  "3": "Grade 3",
  "4": "Grade 4",
  "5": "Grade 5",
  "6": "Grade 6",
  "7": "Grade 7",
  "8": "Grade 8",
  algebra1: "Algebra I",
  geometry: "Geometry",
};

/** /us route grade param for a catalogue key: "3" → "g3",
 *  "algebra1" → "alg1", "geometry" → "geom". */
export function usGradeParamOfKey(key: string): string {
  if (key === "algebra1") return "alg1";
  if (key === "geometry") return "geom";
  return `g${key}`;
}

/** Reverse: the catalogue key for a /us route grade param. */
export function usKeyOfGradeParam(param: string): string | null {
  if (param === "alg1") return "algebra1";
  if (param === "geom") return "geometry";
  const m = param.match(/^g([1-8])$/);
  return m ? m[1] : null;
}

/** The catalogue key a placement belongs to (null when held). */
export function usKeyOfPlacement(p: USPlacement): string | null {
  if (p.course === "algebra2") return null; // held — Decision 7
  return p.grade ?? p.course;
}

/** The /us route grade param for a lesson, or null when the lesson
 *  has no US placement (class C) or is held (Algebra II). */
export function usGradeParamOfLesson(lessonId: string): string | null {
  const p = US_ALL_PLACEMENTS[lessonId];
  if (!p) return null;
  const key = usKeyOfPlacement(p);
  return key ? usGradeParamOfKey(key) : null;
}

/** CCSS domain order (the order domains appear in the standards). */
const DOMAIN_ORDER = [
  "Operations and Algebraic Thinking",
  "Number and Operations in Base Ten",
  "Number and Operations—Fractions",
  "Measurement and Data",
  "Geometry",
  "Ratios and Proportional Relationships",
  "The Number System",
  "Expressions and Equations",
  "Functions",
  "Statistics and Probability",
  "Number and Quantity — The Real Number System",
  "Number and Quantity — Quantities",
  "Algebra — Seeing Structure in Expressions",
  "Algebra — Arithmetic with Polynomials and Rational Expressions",
  "Algebra — Creating Equations",
  "Algebra — Reasoning with Equations and Inequalities",
  "Functions — Interpreting Functions",
  "Functions — Building Functions",
  "Functions — Linear, Quadratic, and Exponential Models",
  "Geometry — Congruence",
  "Geometry — Similarity, Right Triangles, and Trigonometry",
  "Geometry — Circles",
  "Geometry — Expressing Geometric Properties with Equations",
  "Geometry — Geometric Measurement and Dimension",
  "Geometry — Modeling with Geometry",
  "Statistics and Probability — Interpreting Categorical and Quantitative Data",
  "Statistics and Probability — Conditional Probability and the Rules of Probability",
  "Statistics and Probability — Making Inferences and Justifying Conclusions",
];

function domainRank(domain: string): number {
  const i = DOMAIN_ORDER.indexOf(domain);
  return i === -1 ? 999 : i;
}

function buildCatalogue(): USGradeView[] {
  // key -> domain -> entries (insertion order = source order:
  // CURRICULUM iterates the Canadian lines in grade order, then the
  // BC-only units — i.e. source line, then source order).
  const byKey = new Map<string, Map<string, USLessonEntry[]>>();
  const lines = [
    ...CURRICULUM.map((g) => ({
      label: g.label,
      units: g.units.map((u) => ({
        unitId: u.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    })),
    {
      label: "BC",
      units: BC_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "US",
      units: US_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
  ];
  for (const line of lines) {
    for (const unit of line.units) {
      for (const lesson of unit.lessons) {
        const p = US_ALL_PLACEMENTS[lesson.id];
        if (!p) continue; // class C: no CCSS home
        const key = usKeyOfPlacement(p);
        if (!key) continue; // held (Algebra II)
        let domains = byKey.get(key);
        if (!domains) byKey.set(key, (domains = new Map()));
        let list = domains.get(p.domain);
        if (!list) domains.set(p.domain, (list = []));
        list.push({
          id: lesson.id,
          code: lesson.code,
          title: resolveLessonTitle(lesson.id, lesson.title, "United States"),
          href: `/us/${usGradeParamOfKey(key)}/learn/${unit.unitId}/${lesson.id}`,
          sourceGrade: line.label,
          codes: p.codes,
          cls: p.cls,
        });
      }
    }
  }

  return US_GRADE_ORDER.map((grade) => {
    const domains = byKey.get(grade) ?? new Map<string, USLessonEntry[]>();
    const units: USUnitView[] = [...domains.keys()]
      .sort((a, b) => domainRank(a) - domainRank(b))
      .map((domain) => ({
        domain,
        title: domain,
        lessons: domains.get(domain) ?? [],
        quizHref: null,
      }));
    return {
      grade,
      label: US_GRADE_LABELS[grade],
      units,
      lessonCount: units.reduce((n, u) => n + u.lessons.length, 0),
    };
  });
}

export const US_CATALOGUE: USGradeView[] = buildCatalogue();

export function usGradeView(key: string): USGradeView | null {
  return US_CATALOGUE.find((g) => g.grade === key) ?? null;
}

/** Placed (A/B) lesson count — 552 at audit time, incl. held. */
export const US_PLACED_COUNT: number = Object.keys(US_PLACEMENTS).length;

/** US-only gap lessons integrated 2026-11-15 (89). */
export const US_ONLY_COUNT: number = Object.keys(US_ONLY_PLACEMENTS).length;

/** Lessons held out of the catalogue (Algebra II, Decision 7). */
export const US_HELD_COUNT: number = Object.values(US_PLACEMENTS).filter(
  (p) => p.course === "algebra2",
).length;

/** Lessons visible in the US catalogue (552 audit placements
 *  − 9 held + 89 US-only gap lessons − 13 duplicate drops = 619). */
export const US_CATALOGUE_COUNT: number = US_CATALOGUE.reduce(
  (n, g) => n + g.lessonCount,
  0,
);

// ---------------------------------------------------------------------
// Public standards map data (/curriculum/us)
// ---------------------------------------------------------------------

export interface USStandardRow {
  code: string;
  domain: string;
  /** Lessons placed in this grade/course that cite the standard. */
  lessons: number;
  /** Audit short title (gap/partial standards only). */
  text: string | null;
  /** True for untaught subparts of a standard that has lessons. */
  partial: boolean;
}

export interface USGradeStandards {
  grade: string;
  label: string;
  domains: { domain: string; standards: USStandardRow[] }[];
  standardCount: number;
  inDevelopmentCount: number;
}

/** Natural code order: segment-wise, numeric-aware ("3.NF.A.3" <
 *  "3.NF.A.3a" < "3.NF.A.3b" < "3.NF.A.10"-style safe). */
function codeCompare(a: string, b: string): number {
  const ta = a.split(".");
  const tb = b.split(".");
  for (let i = 0; i < Math.max(ta.length, tb.length); i++) {
    const x = ta[i] ?? "";
    const y = tb[i] ?? "";
    if (x === y) continue;
    const mx = x.match(/^([A-Z-]*)(\d+)([a-z]*)$/);
    const my = y.match(/^([A-Z-]*)(\d+)([a-z]*)$/);
    if (mx && my) {
      if (mx[1] !== my[1]) return mx[1] < my[1] ? -1 : 1;
      const dn = Number(mx[2]) - Number(my[2]);
      if (dn !== 0) return dn;
      return mx[3] < my[3] ? -1 : 1;
    }
    return x < y ? -1 : 1;
  }
  return 0;
}

function buildStandardsMap(): USGradeStandards[] {
  // (key, code) -> placed-lesson citation count, from placements
  // (audit placements + US-only gap lessons, so a gap standard a new
  // unit serves stops reading "in development").
  const counts = new Map<string, Map<string, number>>();
  for (const p of Object.values(US_ALL_PLACEMENTS)) {
    const key = usKeyOfPlacement(p);
    if (!key) continue;
    let m = counts.get(key);
    if (!m) counts.set(key, (m = new Map()));
    for (const code of p.codes) m.set(code, (m.get(code) ?? 0) + 1);
  }

  return US_GRADE_ORDER.map((grade) => {
    const rows = new Map<string, USStandardRow>();
    const cited = counts.get(grade) ?? new Map<string, number>();
    for (const [code, n] of cited) {
      rows.set(code, {
        code,
        domain: US_CODE_DOMAIN[code] ?? "Other",
        lessons: n,
        text: null,
        partial: false,
      });
    }
    // Audit gap standards: covered only if re-bucketed lessons cite
    // them here (count above); otherwise in development.
    for (const gap of US_GAP_STANDARDS[grade] ?? []) {
      if (!rows.has(gap.code)) {
        rows.set(gap.code, {
          code: gap.code,
          domain: US_CODE_DOMAIN[gap.code] ?? "Other",
          lessons: 0,
          text: gap.text,
          partial: false,
        });
      }
    }
    // Untaught subparts of otherwise-covered standards.
    for (const part of US_PARTIAL_STANDARDS[grade] ?? []) {
      rows.set(part.code, {
        code: part.code,
        domain: US_CODE_DOMAIN[part.code] ?? "Other",
        lessons: 0,
        text: part.text,
        partial: true,
      });
    }
    const byDomain = new Map<string, USStandardRow[]>();
    for (const row of rows.values()) {
      let arr = byDomain.get(row.domain);
      if (!arr) byDomain.set(row.domain, (arr = []));
      arr.push(row);
    }
    const domains = [...byDomain.keys()]
      .sort((a, b) => domainRank(a) - domainRank(b))
      .map((domain) => ({
        domain,
        standards: (byDomain.get(domain) ?? []).sort((x, y) => codeCompare(x.code, y.code)),
      }));
    const all = domains.flatMap((d) => d.standards);
    return {
      grade,
      label: US_GRADE_LABELS[grade],
      domains,
      standardCount: all.length,
      inDevelopmentCount: all.filter((s) => s.lessons === 0).length,
    };
  });
}

export const US_STANDARDS_MAP: USGradeStandards[] = buildStandardsMap();

/** Lesson count for one standard within one US grade/course
 *  (0 when the standard is still in development there). */
export function usStandardLessonCount(key: string, code: string): number {
  const g = US_STANDARDS_MAP.find((s) => s.grade === key);
  if (!g) return 0;
  for (const d of g.domains) {
    const row = d.standards.find((s) => s.code === code);
    if (row) return row.lessons;
  }
  return 0;
}

// ---------------------------------------------------------------------
// Enrichment strands (integrated 2026-11-15) — deliberately labelled
// exceptions, on BC's honest-labelling pattern. These lessons sit
// OUTSIDE the CCSS domain groupings above: financial literacy is set
// by state standards in the US, not by Common Core, so the strand is
// labelled as enrichment and never counted as standards coverage.
// The lessons themselves are the BC financial-literacy lessons (one
// progress record each, shared with the Canadian catalogues).
// ---------------------------------------------------------------------

export interface USEnrichmentLesson {
  id: string;
  code: string;
  title: string;
  href: string;
}

export interface USEnrichmentSection {
  id: string;
  /** The section label, shown verbatim on the catalogue page. */
  title: string;
  blurb: string;
  lessons: USEnrichmentLesson[];
}

function bcLessonEntry(
  lessonId: string,
  href: string,
): USEnrichmentLesson | null {
  for (const u of BC_ONLY_UNITS) {
    const l = u.lessons.find((x) => x.id === lessonId);
    if (l) return { id: l.id, code: l.code, title: l.title, href };
  }
  return null;
}

function buildEnrichment(): USEnrichmentSection[] {
  const finance: USEnrichmentLesson[] = [];
  // Class C lessons (no CCSS home) link to their canonical /bc
  // routes — the /us routes are placement-driven and these lessons
  // deliberately carry no US placement. bcg9u01-1 is the exception:
  // it IS placed (Grade 7, 7.RP.A.3 simple interest), so it links to
  // its /us route and also appears in the Grade 7 groupings above.
  for (const lessonId of ["bcg5u01-1", "bcg6u01-1", "bcg9u01-1", "bcg9u01-2"]) {
    const unitId = lessonId.replace(/-\d+$/, "");
    const placed = US_PLACEMENTS[lessonId];
    const href = placed
      ? `/us/${usGradeParamOfLesson(lessonId)}/learn/${unitId}/${lessonId}`
      : `/bc/${bcGradeParamOfUnit(unitId)}/learn/${unitId}/${lessonId}`;
    const entry = bcLessonEntry(lessonId, href);
    if (entry) finance.push(entry);
  }
  return [
    {
      id: "personal-finance",
      title:
        "Personal Finance — enrichment; financial literacy is set by state standards, not Common Core",
      blurb:
        "Budgeting, saving and banking lessons from our Canadian catalogue, offered as enrichment. They are not Common Core content and are not counted in the standards map.",
      lessons: finance,
    },
  ];
}

export const US_ENRICHMENT: USEnrichmentSection[] = buildEnrichment();
