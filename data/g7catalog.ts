// Catalog registry for Grade 7 units G7U01–G7U10 — the Grade 7 mirror of
// data/catalog.ts. Each unit module under data/g7u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g7/* routes and the /grades/7 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G7U01_META, G7U01_LESSONS, G7U01_DATA, G7U01_QUIZ } from "./g7u01/index";
import { G7U02_META, G7U02_LESSONS, G7U02_DATA, G7U02_QUIZ } from "./g7u02/index";
import { G7U03_META, G7U03_LESSONS, G7U03_DATA, G7U03_QUIZ } from "./g7u03/index";
import { G7U04_META, G7U04_LESSONS, G7U04_DATA, G7U04_QUIZ } from "./g7u04/index";
import { G7U05_META, G7U05_LESSONS, G7U05_DATA, G7U05_QUIZ } from "./g7u05/index";
import { G7U06_META, G7U06_LESSONS, G7U06_DATA, G7U06_QUIZ } from "./g7u06/index";
import { G7U07_META, G7U07_LESSONS, G7U07_DATA, G7U07_QUIZ } from "./g7u07/index";
import { G7U08_META, G7U08_LESSONS, G7U08_DATA, G7U08_QUIZ } from "./g7u08/index";
import { G7U09_META, G7U09_LESSONS, G7U09_DATA, G7U09_QUIZ } from "./g7u09/index";
import { G7U10_META, G7U10_LESSONS, G7U10_DATA, G7U10_QUIZ } from "./g7u10/index";

export type { UnitCatalog };
export type G7UnitCatalog = UnitCatalog;

export const G7_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g7u01: buildUnit(G7U01_META, G7U01_LESSONS, G7U01_DATA, G7U01_QUIZ),
  g7u02: buildUnit(G7U02_META, G7U02_LESSONS, G7U02_DATA, G7U02_QUIZ),
  g7u03: buildUnit(G7U03_META, G7U03_LESSONS, G7U03_DATA, G7U03_QUIZ),
  g7u04: buildUnit(G7U04_META, G7U04_LESSONS, G7U04_DATA, G7U04_QUIZ),
  g7u05: buildUnit(G7U05_META, G7U05_LESSONS, G7U05_DATA, G7U05_QUIZ),
  g7u06: buildUnit(G7U06_META, G7U06_LESSONS, G7U06_DATA, G7U06_QUIZ),
  g7u07: buildUnit(G7U07_META, G7U07_LESSONS, G7U07_DATA, G7U07_QUIZ),
  g7u08: buildUnit(G7U08_META, G7U08_LESSONS, G7U08_DATA, G7U08_QUIZ),
  g7u09: buildUnit(G7U09_META, G7U09_LESSONS, G7U09_DATA, G7U09_QUIZ),
  g7u10: buildUnit(G7U10_META, G7U10_LESSONS, G7U10_DATA, G7U10_QUIZ),
};

export const G7_ALL_UNITS: UnitCatalog[] = [
  G7_UNIT_CATALOG.g7u01,
  G7_UNIT_CATALOG.g7u02,
  G7_UNIT_CATALOG.g7u03,
  G7_UNIT_CATALOG.g7u04,
  G7_UNIT_CATALOG.g7u05,
  G7_UNIT_CATALOG.g7u06,
  G7_UNIT_CATALOG.g7u07,
  G7_UNIT_CATALOG.g7u08,
  G7_UNIT_CATALOG.g7u09,
  G7_UNIT_CATALOG.g7u10,
];

export const G7_ALL_UNIT_IDS: string[] = G7_ALL_UNITS.map((u) => u.meta.unitId);

export function getG7Unit(unitId: string): UnitCatalog | undefined {
  return G7_UNIT_CATALOG[unitId];
}

export function getG7UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG7Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/7 course page — the Grade 7 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G7 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE7_UNITS: UnitInfo[] = [
  { id: "g7u01", title: G7U01_META.title, outcomes: "N1, N4, N7", lessons: G7U01_LESSONS.length, notes: "Divisibility rules; terminating & repeating decimals ↔ fractions; ordering rational numbers" },
  { id: "g7u02", title: G7U02_META.title, outcomes: "N2, N3", lessons: G7U02_LESSONS.length, notes: "Decimal operations to solve problems; percents from 1% to 100%" },
  { id: "g7u03", title: G7U03_META.title, outcomes: "N5", lessons: G7U03_LESSONS.length, notes: "Add & subtract positive fractions and mixed numbers — like and unlike denominators" },
  { id: "g7u04", title: G7U04_META.title, outcomes: "N6", lessons: G7U04_LESSONS.length, notes: "Add and subtract integers — concretely, pictorially and symbolically" },
  { id: "g7u05", title: G7U05_META.title, outcomes: "PR1, PR2", lessons: G7U05_LESSONS.length, notes: "Oral & written patterns as linear relations; tables of values, graphs and conclusions" },
  { id: "g7u06", title: G7U06_META.title, outcomes: "PR3–PR7", lessons: G7U06_LESSONS.length, notes: "Expressions vs equations; preservation of equality; one-step and two-step linear equations" },
  { id: "g7u07", title: G7U07_META.title, outcomes: "SS1, SS2", lessons: G7U07_LESSONS.length, notes: "Radius, diameter, circumference and pi; area of triangles, parallelograms and circles" },
  { id: "g7u08", title: G7U08_META.title, outcomes: "SS3, SS4, SS5", lessons: G7U08_LESSONS.length, notes: "Perpendicular & parallel constructions, bisectors; four-quadrant plotting and transformations" },
  { id: "g7u09", title: G7U09_META.title, outcomes: "SP1, SP2, SP3", lessons: G7U09_LESSONS.length, notes: "Mean, median, mode and range; the effect of outliers; circle graphs built and interpreted" },
  { id: "g7u10", title: G7U10_META.title, outcomes: "SP4, SP5, SP6", lessons: G7U10_LESSONS.length, notes: "Probability as ratio, fraction and percent; sample spaces; theoretical vs experimental probability" },
];
