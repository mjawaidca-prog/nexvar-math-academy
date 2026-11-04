// Catalog registry for Grade 5 units G5U01–G5U13 — the Grade 5 mirror of
// data/catalog.ts. Each unit module under data/g5u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g5/* routes and the /grades/5 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G5U01_META, G5U01_LESSONS, G5U01_DATA, G5U01_QUIZ } from "./g5u01/index";
import { G5U02_META, G5U02_LESSONS, G5U02_DATA, G5U02_QUIZ } from "./g5u02/index";
import { G5U03_META, G5U03_LESSONS, G5U03_DATA, G5U03_QUIZ } from "./g5u03/index";
import { G5U04_META, G5U04_LESSONS, G5U04_DATA, G5U04_QUIZ } from "./g5u04/index";
import { G5U05_META, G5U05_LESSONS, G5U05_DATA, G5U05_QUIZ } from "./g5u05/index";
import { G5U06_META, G5U06_LESSONS, G5U06_DATA, G5U06_QUIZ } from "./g5u06/index";
import { G5U07_META, G5U07_LESSONS, G5U07_DATA, G5U07_QUIZ } from "./g5u07/index";
import { G5U08_META, G5U08_LESSONS, G5U08_DATA, G5U08_QUIZ } from "./g5u08/index";
import { G5U09_META, G5U09_LESSONS, G5U09_DATA, G5U09_QUIZ } from "./g5u09/index";
import { G5U10_META, G5U10_LESSONS, G5U10_DATA, G5U10_QUIZ } from "./g5u10/index";
import { G5U11_META, G5U11_LESSONS, G5U11_DATA, G5U11_QUIZ } from "./g5u11/index";
import { G5U12_META, G5U12_LESSONS, G5U12_DATA, G5U12_QUIZ } from "./g5u12/index";
import { G5U13_META, G5U13_LESSONS, G5U13_DATA, G5U13_QUIZ } from "./g5u13/index";

export type { UnitCatalog };
export type G5UnitCatalog = UnitCatalog;

export const G5_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g5u01: buildUnit(G5U01_META, G5U01_LESSONS, G5U01_DATA, G5U01_QUIZ),
  g5u02: buildUnit(G5U02_META, G5U02_LESSONS, G5U02_DATA, G5U02_QUIZ),
  g5u03: buildUnit(G5U03_META, G5U03_LESSONS, G5U03_DATA, G5U03_QUIZ),
  g5u04: buildUnit(G5U04_META, G5U04_LESSONS, G5U04_DATA, G5U04_QUIZ),
  g5u05: buildUnit(G5U05_META, G5U05_LESSONS, G5U05_DATA, G5U05_QUIZ),
  g5u06: buildUnit(G5U06_META, G5U06_LESSONS, G5U06_DATA, G5U06_QUIZ),
  g5u07: buildUnit(G5U07_META, G5U07_LESSONS, G5U07_DATA, G5U07_QUIZ),
  g5u08: buildUnit(G5U08_META, G5U08_LESSONS, G5U08_DATA, G5U08_QUIZ),
  g5u09: buildUnit(G5U09_META, G5U09_LESSONS, G5U09_DATA, G5U09_QUIZ),
  g5u10: buildUnit(G5U10_META, G5U10_LESSONS, G5U10_DATA, G5U10_QUIZ),
  g5u11: buildUnit(G5U11_META, G5U11_LESSONS, G5U11_DATA, G5U11_QUIZ),
  g5u12: buildUnit(G5U12_META, G5U12_LESSONS, G5U12_DATA, G5U12_QUIZ),
  g5u13: buildUnit(G5U13_META, G5U13_LESSONS, G5U13_DATA, G5U13_QUIZ),
};

export const G5_ALL_UNITS: UnitCatalog[] = [
  G5_UNIT_CATALOG.g5u01,
  G5_UNIT_CATALOG.g5u02,
  G5_UNIT_CATALOG.g5u03,
  G5_UNIT_CATALOG.g5u04,
  G5_UNIT_CATALOG.g5u05,
  G5_UNIT_CATALOG.g5u06,
  G5_UNIT_CATALOG.g5u07,
  G5_UNIT_CATALOG.g5u08,
  G5_UNIT_CATALOG.g5u09,
  G5_UNIT_CATALOG.g5u10,
  G5_UNIT_CATALOG.g5u11,
  G5_UNIT_CATALOG.g5u12,
  G5_UNIT_CATALOG.g5u13,
];

export const G5_ALL_UNIT_IDS: string[] = G5_ALL_UNITS.map((u) => u.meta.unitId);

export function getG5Unit(unitId: string): UnitCatalog | undefined {
  return G5_UNIT_CATALOG[unitId];
}

export function getG5UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG5Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/5 course page — the Grade 5 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G5 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE5_UNITS: UnitInfo[] = [
  { id: "g5u01", title: G5U01_META.title, outcomes: "5N1", lessons: G5U01_LESSONS.length, notes: "Numbers within 10,000,000 and decimals to thousandths; the value of each digit; comparing, ordering and rounding; money in decimal notation" },
  { id: "g5u02", title: G5U02_META.title, outcomes: "5N2", lessons: G5U02_LESSONS.length, notes: "Adding and subtracting within 1,000,000 with standard algorithms, including decimals to thousandths; estimating to judge whether an answer is reasonable" },
  { id: "g5u03", title: G5U03_META.title, outcomes: "5N3", lessons: G5U03_LESSONS.length, notes: "Divisibility investigated for 0 to 10, with generalized tests for 2, 3 and 5; why division by zero is impossible" },
  { id: "g5u04", title: G5U04_META.title, outcomes: "5N4", lessons: G5U04_LESSONS.length, notes: "Multiplication within 100,000 (up to 3-digit by 2-digit) and division (up to 3-digit by 1-digit) with standard algorithms; remainders interpreted by context; estimating products and quotients" },
  { id: "g5u05", title: G5U05_META.title, outcomes: "5N5", lessons: G5U05_LESSONS.length, notes: "Improper fractions and mixed numbers; converting between them; comparing and ordering fractions; fractions on the number line" },
  { id: "g5u06", title: G5U06_META.title, outcomes: "5N6", lessons: G5U06_LESSONS.length, notes: "Adding and subtracting fractions and mixed numbers with common denominators only, including regrouping; results simplified" },
  { id: "g5u07", title: G5U07_META.title, outcomes: "5N7", lessons: G5U07_LESSONS.length, notes: "Ratios introduced — part-to-part and part-to-whole; one relationship shown as a ratio, fraction, decimal and percent; ratios in context" },
  { id: "g5u08", title: G5U08_META.title, outcomes: "5A1", lessons: G5U08_LESSONS.length, notes: "Expressions with one or two terms, evaluated by substitution; order of operations with parentheses; writing equations and solving with inverse operations" },
  { id: "g5u09", title: G5U09_META.title, outcomes: "5G1", lessons: G5U09_LESSONS.length, notes: "Line symmetry and rotation symmetry; order of symmetry as the number of overlaps in a full turn; symmetry in shapes and design" },
  { id: "g5u10", title: G5U10_META.title, outcomes: "5CG1", lessons: G5U10_LESSONS.length, notes: "The coordinate grid — axes, origin and ordered pairs; plotting and reading points in the first quadrant only; grids in maps and games" },
  { id: "g5u11", title: G5U11_META.title, outcomes: "5M1", lessons: G5U11_LESSONS.length, notes: "Perimeter and area of rectangles; area in cm2, m2 and km2; same area with different perimeters; choosing the unit" },
  { id: "g5u12", title: G5U12_META.title, outcomes: "5P1", lessons: G5U12_LESSONS.length, notes: "Arithmetic sequences in tables of values; the pattern rule limited to one operation, in words and in symbols; graphing a sequence in the first quadrant" },
  { id: "g5u13", title: G5U13_META.title, outcomes: "5ST1", lessons: G5U13_LESSONS.length, notes: "Categorical frequency — tallying and frequency tables; the mode (none, one, or several); bar graphs, dot plots and stem-and-leaf plots; asking good questions" },
];
