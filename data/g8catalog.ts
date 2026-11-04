// Catalog registry for Grade 8 units G8U01–G8U12 — the Grade 8 mirror of
// data/catalog.ts. Each unit module under data/g8u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g8/* routes and the /grades/8 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G8U01_META, G8U01_LESSONS, G8U01_DATA, G8U01_QUIZ } from "./g8u01/index";
import { G8U02_META, G8U02_LESSONS, G8U02_DATA, G8U02_QUIZ } from "./g8u02/index";
import { G8U03_META, G8U03_LESSONS, G8U03_DATA, G8U03_QUIZ } from "./g8u03/index";
import { G8U04_META, G8U04_LESSONS, G8U04_DATA, G8U04_QUIZ } from "./g8u04/index";
import { G8U05_META, G8U05_LESSONS, G8U05_DATA, G8U05_QUIZ } from "./g8u05/index";
import { G8U06_META, G8U06_LESSONS, G8U06_DATA, G8U06_QUIZ } from "./g8u06/index";
import { G8U07_META, G8U07_LESSONS, G8U07_DATA, G8U07_QUIZ } from "./g8u07/index";
import { G8U08_META, G8U08_LESSONS, G8U08_DATA, G8U08_QUIZ } from "./g8u08/index";
import { G8U09_META, G8U09_LESSONS, G8U09_DATA, G8U09_QUIZ } from "./g8u09/index";
import { G8U10_META, G8U10_LESSONS, G8U10_DATA, G8U10_QUIZ } from "./g8u10/index";
import { G8U11_META, G8U11_LESSONS, G8U11_DATA, G8U11_QUIZ } from "./g8u11/index";
import { G8U12_META, G8U12_LESSONS, G8U12_DATA, G8U12_QUIZ } from "./g8u12/index";

export type { UnitCatalog };
export type G8UnitCatalog = UnitCatalog;

export const G8_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g8u01: buildUnit(G8U01_META, G8U01_LESSONS, G8U01_DATA, G8U01_QUIZ),
  g8u02: buildUnit(G8U02_META, G8U02_LESSONS, G8U02_DATA, G8U02_QUIZ),
  g8u03: buildUnit(G8U03_META, G8U03_LESSONS, G8U03_DATA, G8U03_QUIZ),
  g8u04: buildUnit(G8U04_META, G8U04_LESSONS, G8U04_DATA, G8U04_QUIZ),
  g8u05: buildUnit(G8U05_META, G8U05_LESSONS, G8U05_DATA, G8U05_QUIZ),
  g8u06: buildUnit(G8U06_META, G8U06_LESSONS, G8U06_DATA, G8U06_QUIZ),
  g8u07: buildUnit(G8U07_META, G8U07_LESSONS, G8U07_DATA, G8U07_QUIZ),
  g8u08: buildUnit(G8U08_META, G8U08_LESSONS, G8U08_DATA, G8U08_QUIZ),
  g8u09: buildUnit(G8U09_META, G8U09_LESSONS, G8U09_DATA, G8U09_QUIZ),
  g8u10: buildUnit(G8U10_META, G8U10_LESSONS, G8U10_DATA, G8U10_QUIZ),
  g8u11: buildUnit(G8U11_META, G8U11_LESSONS, G8U11_DATA, G8U11_QUIZ),
  g8u12: buildUnit(G8U12_META, G8U12_LESSONS, G8U12_DATA, G8U12_QUIZ),
};

export const G8_ALL_UNITS: UnitCatalog[] = [
  G8_UNIT_CATALOG.g8u01,
  G8_UNIT_CATALOG.g8u02,
  G8_UNIT_CATALOG.g8u03,
  G8_UNIT_CATALOG.g8u04,
  G8_UNIT_CATALOG.g8u05,
  G8_UNIT_CATALOG.g8u06,
  G8_UNIT_CATALOG.g8u07,
  G8_UNIT_CATALOG.g8u08,
  G8_UNIT_CATALOG.g8u09,
  G8_UNIT_CATALOG.g8u10,
  G8_UNIT_CATALOG.g8u11,
  G8_UNIT_CATALOG.g8u12,
];

export const G8_ALL_UNIT_IDS: string[] = G8_ALL_UNITS.map((u) => u.meta.unitId);

export function getG8Unit(unitId: string): UnitCatalog | undefined {
  return G8_UNIT_CATALOG[unitId];
}

export function getG8UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG8Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/8 course page — the Grade 8 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G8 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE8_UNITS: UnitInfo[] = [
  { id: "g8u01", title: G8U01_META.title, outcomes: "8N1.1", lessons: G8U01_LESSONS.length, notes: "All four operations with rational numbers; repeating decimals on the number line; order of operations and percent applications" },
  { id: "g8u02", title: G8U02_META.title, outcomes: "8N1.2, 8N3", lessons: G8U02_LESSONS.length, notes: "Irrational numbers and the density of the number line; perfect squares and square roots within 144; approximating roots of non-perfect squares" },
  { id: "g8u03", title: G8U03_META.title, outcomes: "8N5", lessons: G8U03_LESSONS.length, notes: "Multiplicative relationships; the constant of proportionality k — one constant named as unit rate, scale factor and slope; proportional or not" },
  { id: "g8u04", title: G8U04_META.title, outcomes: "8A1", lessons: G8U04_LESSONS.length, notes: "Powers in single-variable algebraic terms; classifying polynomials by terms and degree; adding and subtracting monomials (like terms)" },
  { id: "g8u05", title: G8U05_META.title, outcomes: "8A2", lessons: G8U05_LESSONS.length, notes: "Linear equations with rational coefficients, parentheses and variables on both sides; converting to an equivalent integer equation" },
  { id: "g8u06", title: G8U06_META.title, outcomes: "8A3", lessons: G8U06_LESSONS.length, notes: "Strict and non-strict inequalities as number-line rays; verifying a possible solution by substitution; representing situations — interpret only" },
  { id: "g8u07", title: G8U07_META.title, outcomes: "8G1.1, 8G1.2", lessons: G8U07_LESSONS.length, notes: "Scale factor and similar figures; the area scale factor — the square of the linear scale factor; dilations on the coordinate grid, centre at the origin" },
  { id: "g8u08", title: G8U08_META.title, outcomes: "8G2", lessons: G8U08_LESSONS.length, notes: "The Pythagorean theorem — missing sides and real problems; angle relationships in triangles" },
  { id: "g8u09", title: G8U09_META.title, outcomes: "8M2", lessons: G8U09_LESSONS.length, notes: "Nets and 2-D models; surface area of right prisms, right pyramids and right cylinders" },
  { id: "g8u10", title: G8U10_META.title, outcomes: "8F1", lessons: G8U10_LESSONS.length, notes: "Linear functions and their graphs; slope from two points; slope-intercept form y = mx + b and the two intercepts; parallel and perpendicular slopes" },
  { id: "g8u11", title: G8U11_META.title, outcomes: "8ST1.1, 8ST1.2", lessons: G8U11_LESSONS.length, notes: "Shapes of distributions — symmetric, uniform, skewed; choosing mean or median by shape; circle graphs built from percents and compared across representations" },
  { id: "g8u12", title: G8U12_META.title, outcomes: "8PR1", lessons: G8U12_LESSONS.length, notes: "Sample spaces and set notation; independent events modelled in the sample space; dependent events — two events without replacement" },
];
