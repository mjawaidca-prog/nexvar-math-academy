// Catalog registry for Grade 3 units G3U01–G3U13 — the Grade 3 mirror of
// data/catalog.ts. Each unit module under data/g3u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g3/* routes and the /grades/3 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G3U01_META, G3U01_LESSONS, G3U01_DATA, G3U01_QUIZ } from "./g3u01/index";
import { G3U02_META, G3U02_LESSONS, G3U02_DATA, G3U02_QUIZ } from "./g3u02/index";
import { G3U03_META, G3U03_LESSONS, G3U03_DATA, G3U03_QUIZ } from "./g3u03/index";
import { G3U04_META, G3U04_LESSONS, G3U04_DATA, G3U04_QUIZ } from "./g3u04/index";
import { G3U05_META, G3U05_LESSONS, G3U05_DATA, G3U05_QUIZ } from "./g3u05/index";
import { G3U06_META, G3U06_LESSONS, G3U06_DATA, G3U06_QUIZ } from "./g3u06/index";
import { G3U07_META, G3U07_LESSONS, G3U07_DATA, G3U07_QUIZ } from "./g3u07/index";
import { G3U08_META, G3U08_LESSONS, G3U08_DATA, G3U08_QUIZ } from "./g3u08/index";
import { G3U09_META, G3U09_LESSONS, G3U09_DATA, G3U09_QUIZ } from "./g3u09/index";
import { G3U10_META, G3U10_LESSONS, G3U10_DATA, G3U10_QUIZ } from "./g3u10/index";
import { G3U11_META, G3U11_LESSONS, G3U11_DATA, G3U11_QUIZ } from "./g3u11/index";
import { G3U12_META, G3U12_LESSONS, G3U12_DATA, G3U12_QUIZ } from "./g3u12/index";
import { G3U13_META, G3U13_LESSONS, G3U13_DATA, G3U13_QUIZ } from "./g3u13/index";

export type { UnitCatalog };
export type G3UnitCatalog = UnitCatalog;

export const G3_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g3u01: buildUnit(G3U01_META, G3U01_LESSONS, G3U01_DATA, G3U01_QUIZ),
  g3u02: buildUnit(G3U02_META, G3U02_LESSONS, G3U02_DATA, G3U02_QUIZ),
  g3u03: buildUnit(G3U03_META, G3U03_LESSONS, G3U03_DATA, G3U03_QUIZ),
  g3u04: buildUnit(G3U04_META, G3U04_LESSONS, G3U04_DATA, G3U04_QUIZ),
  g3u05: buildUnit(G3U05_META, G3U05_LESSONS, G3U05_DATA, G3U05_QUIZ),
  g3u06: buildUnit(G3U06_META, G3U06_LESSONS, G3U06_DATA, G3U06_QUIZ),
  g3u07: buildUnit(G3U07_META, G3U07_LESSONS, G3U07_DATA, G3U07_QUIZ),
  g3u08: buildUnit(G3U08_META, G3U08_LESSONS, G3U08_DATA, G3U08_QUIZ),
  g3u09: buildUnit(G3U09_META, G3U09_LESSONS, G3U09_DATA, G3U09_QUIZ),
  g3u10: buildUnit(G3U10_META, G3U10_LESSONS, G3U10_DATA, G3U10_QUIZ),
  g3u11: buildUnit(G3U11_META, G3U11_LESSONS, G3U11_DATA, G3U11_QUIZ),
  g3u12: buildUnit(G3U12_META, G3U12_LESSONS, G3U12_DATA, G3U12_QUIZ),
  g3u13: buildUnit(G3U13_META, G3U13_LESSONS, G3U13_DATA, G3U13_QUIZ),
};

export const G3_ALL_UNITS: UnitCatalog[] = [
  G3_UNIT_CATALOG.g3u01,
  G3_UNIT_CATALOG.g3u02,
  G3_UNIT_CATALOG.g3u03,
  G3_UNIT_CATALOG.g3u04,
  G3_UNIT_CATALOG.g3u05,
  G3_UNIT_CATALOG.g3u06,
  G3_UNIT_CATALOG.g3u07,
  G3_UNIT_CATALOG.g3u08,
  G3_UNIT_CATALOG.g3u09,
  G3_UNIT_CATALOG.g3u10,
  G3_UNIT_CATALOG.g3u11,
  G3_UNIT_CATALOG.g3u12,
  G3_UNIT_CATALOG.g3u13,
];

export const G3_ALL_UNIT_IDS: string[] = G3_ALL_UNITS.map((u) => u.meta.unitId);

export function getG3Unit(unitId: string): UnitCatalog | undefined {
  return G3_UNIT_CATALOG[unitId];
}

export function getG3UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG3Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/3 course page — the Grade 3 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G3 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE3_UNITS: UnitInfo[] = [
  { id: "g3u01", title: G3U01_META.title, outcomes: "3N1", lessons: G3U01_LESSONS.length, notes: "Place value to 100 000 — whole numbers only, no decimals in Grade 3; each place is 10 times the place to its right" },
  { id: "g3u02", title: G3U02_META.title, outcomes: "3N1", lessons: G3U02_LESSONS.length, notes: "Counting money — nickels, dimes and quarters counted in cents, loonies, toonies and bills in dollars; mixed collections reported in words, never decimal notation" },
  { id: "g3u03", title: G3U03_META.title, outcomes: "3N2", lessons: G3U03_LESSONS.length, notes: "Adding and subtracting within 1000 with the standard algorithms, with estimates used to check that answers are reasonable" },
  { id: "g3u04", title: G3U04_META.title, outcomes: "3N3", lessons: G3U04_LESSONS.length, notes: "Making sense of multiplication and division within 100 — equal groups, arrays and sharing, with remainders interpreted in context" },
  { id: "g3u05", title: G3U05_META.title, outcomes: "3N3", lessons: G3U05_LESSONS.length, notes: "Multiplication and division strategies and fact recall within 100 — factors to 10; strategies only, no written algorithms" },
  { id: "g3u06", title: G3U06_META.title, outcomes: "3N4", lessons: G3U06_LESSONS.length, notes: "Fractions in relation to exactly one whole only, denominators to 12 — naming, comparing, ordering and building fractions from unit fractions" },
  { id: "g3u07", title: G3U07_META.title, outcomes: "3A1", lessons: G3U07_LESSONS.length, notes: "Equality and equations with one unknown — values from 0 to 100; equations solved, checked and written from word problems" },
  { id: "g3u08", title: G3U08_META.title, outcomes: "3G1", lessons: G3U08_LESSONS.length, notes: "Properties of polygons — sides, vertices, parallel sides and right angles; regular and irregular polygons sorted and described by their attributes" },
  { id: "g3u09", title: G3U09_META.title, outcomes: "3M1", lessons: G3U09_LESSONS.length, notes: "Length and perimeter in centimetres and metres — measuring with rulers, choosing sensible units and estimating against benchmarks" },
  { id: "g3u10", title: G3U10_META.title, outcomes: "3M2", lessons: G3U10_LESSONS.length, notes: "Angles compared qualitatively — the right angle is the only referent; no degrees or protractors taught" },
  { id: "g3u11", title: G3U11_META.title, outcomes: "3P1", lessons: G3U11_LESSONS.length, notes: "Numerical sequences — describing the pattern rule, extending sequences and finding missing terms" },
  { id: "g3u12", title: G3U12_META.title, outcomes: "3T1", lessons: G3U12_LESSONS.length, notes: "Telling time to the minute — minutes past and until, a.m. and p.m., and expressing time on the 24-hour cycle" },
  { id: "g3u13", title: G3U13_META.title, outcomes: "3ST1", lessons: G3U13_LESSONS.length, notes: "First-hand and second-hand data shown in one-to-one graphs only — pictographs, bar graphs and dot plots, and what they tell us" },
];
