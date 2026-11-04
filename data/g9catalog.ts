// Catalog registry for Grade 9 units G9U01–G9U09 — the Grade 9 mirror of
// data/catalog.ts. Each unit module under data/g9u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g9/* routes and the /grades/9 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G9U01_META, G9U01_LESSONS, G9U01_DATA, G9U01_QUIZ } from "./g9u01/index";
import { G9U02_META, G9U02_LESSONS, G9U02_DATA, G9U02_QUIZ } from "./g9u02/index";
import { G9U03_META, G9U03_LESSONS, G9U03_DATA, G9U03_QUIZ } from "./g9u03/index";
import { G9U04_META, G9U04_LESSONS, G9U04_DATA, G9U04_QUIZ } from "./g9u04/index";
import { G9U05_META, G9U05_LESSONS, G9U05_DATA, G9U05_QUIZ } from "./g9u05/index";
import { G9U06_META, G9U06_LESSONS, G9U06_DATA, G9U06_QUIZ } from "./g9u06/index";
import { G9U07_META, G9U07_LESSONS, G9U07_DATA, G9U07_QUIZ } from "./g9u07/index";
import { G9U08_META, G9U08_LESSONS, G9U08_DATA, G9U08_QUIZ } from "./g9u08/index";
import { G9U09_META, G9U09_LESSONS, G9U09_DATA, G9U09_QUIZ } from "./g9u09/index";

export type { UnitCatalog };
export type G9UnitCatalog = UnitCatalog;

export const G9_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g9u01: buildUnit(G9U01_META, G9U01_LESSONS, G9U01_DATA, G9U01_QUIZ),
  g9u02: buildUnit(G9U02_META, G9U02_LESSONS, G9U02_DATA, G9U02_QUIZ),
  g9u03: buildUnit(G9U03_META, G9U03_LESSONS, G9U03_DATA, G9U03_QUIZ),
  g9u04: buildUnit(G9U04_META, G9U04_LESSONS, G9U04_DATA, G9U04_QUIZ),
  g9u05: buildUnit(G9U05_META, G9U05_LESSONS, G9U05_DATA, G9U05_QUIZ),
  g9u06: buildUnit(G9U06_META, G9U06_LESSONS, G9U06_DATA, G9U06_QUIZ),
  g9u07: buildUnit(G9U07_META, G9U07_LESSONS, G9U07_DATA, G9U07_QUIZ),
  g9u08: buildUnit(G9U08_META, G9U08_LESSONS, G9U08_DATA, G9U08_QUIZ),
  g9u09: buildUnit(G9U09_META, G9U09_LESSONS, G9U09_DATA, G9U09_QUIZ),
};

export const G9_ALL_UNITS: UnitCatalog[] = [
  G9_UNIT_CATALOG.g9u01,
  G9_UNIT_CATALOG.g9u02,
  G9_UNIT_CATALOG.g9u03,
  G9_UNIT_CATALOG.g9u04,
  G9_UNIT_CATALOG.g9u05,
  G9_UNIT_CATALOG.g9u06,
  G9_UNIT_CATALOG.g9u07,
  G9_UNIT_CATALOG.g9u08,
  G9_UNIT_CATALOG.g9u09,
];

export const G9_ALL_UNIT_IDS: string[] = G9_ALL_UNITS.map((u) => u.meta.unitId);

export function getG9Unit(unitId: string): UnitCatalog | undefined {
  return G9_UNIT_CATALOG[unitId];
}

export function getG9UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG9Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/9 course page — the Grade 9 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G9 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE9_UNITS: UnitInfo[] = [
  { id: "g9u01", title: G9U01_META.title, outcomes: "9N1", lessons: G9U01_LESSONS.length, notes: "The real number sets — natural, whole, integer, rational, irrational; set language and set-builder notation; classifying and ordering; unions and intersections on the number line" },
  { id: "g9u02", title: G9U02_META.title, outcomes: "9N3.1/9N3.2", lessons: G9U02_LESSONS.length, notes: "Exponent laws — products, quotients, powers of powers; zero and negative integer exponents; powers of 10 and place value; scientific notation for very large and very small numbers" },
  { id: "g9u03", title: G9U03_META.title, outcomes: "9A1", lessons: G9U03_LESSONS.length, notes: "Polynomial language — terms, coefficients, degree; adding and subtracting polynomials; multiplying monomials and polynomials; expanding products of two polynomials (each at most 3 terms)" },
  { id: "g9u04", title: G9U04_META.title, outcomes: "9A2/9A3", lessons: G9U04_LESSONS.length, notes: "Solving x² = a and x² + c = 0; linear inequalities — what a solution set means, graphing solutions and set-builder notation" },
  { id: "g9u05", title: G9U05_META.title, outcomes: "9G1.1", lessons: G9U05_LESSONS.length, notes: "Congruence criteria SSS, SAS, ASA and corresponding parts; similarity criteria AA, SSS, SAS; the proportionality theorem and the altitude theorem" },
  { id: "g9u06", title: G9U06_META.title, outcomes: "9M2.1/9M2.2", lessons: G9U06_LESSONS.length, notes: "Surface area and volume of right composite 3-D shapes — decompose and add (formulas given); how surface area and volume relate when a shape changes" },
  { id: "g9u07", title: G9U07_META.title, outcomes: "9F1", lessons: G9U07_LESSONS.length, notes: "One situation, four representations — words, table, graph, equation; slope as rate of change in context; domain and range in context (set-builder notation)" },
  { id: "g9u08", title: G9U08_META.title, outcomes: "9ST1", lessons: G9U08_LESSONS.length, notes: "The five-number summary; interquartile range and the 1.5 × IQR outlier rule; box plots — building and reading; comparing distributions by spread" },
  { id: "g9u09", title: G9U09_META.title, outcomes: "9PR1", lessons: G9U09_LESSONS.length, notes: "Unions, intersections and Venn diagrams; complements — the probability of NOT; the addition rule for non-mutually exclusive events" },
];
