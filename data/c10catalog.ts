// Catalog registry for Mathematics 10C units C10U01–C10U08 — the Grade 10
// (10C) mirror of data/catalog.ts. Each unit module under data/c10u<NN>/
// exports META / LESSONS / DATA / QUIZ in the same shape as the Grade 6
// units; this file normalises them with the same buildUnit() used for
// Grade 6 and serves the /c10/* routes and the /grades/10 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { C10U01_META, C10U01_LESSONS, C10U01_DATA, C10U01_QUIZ } from "./c10u01/index";
import { C10U02_META, C10U02_LESSONS, C10U02_DATA, C10U02_QUIZ } from "./c10u02/index";
import { C10U03_META, C10U03_LESSONS, C10U03_DATA, C10U03_QUIZ } from "./c10u03/index";
import { C10U04_META, C10U04_LESSONS, C10U04_DATA, C10U04_QUIZ } from "./c10u04/index";
import { C10U05_META, C10U05_LESSONS, C10U05_DATA, C10U05_QUIZ } from "./c10u05/index";
import { C10U06_META, C10U06_LESSONS, C10U06_DATA, C10U06_QUIZ } from "./c10u06/index";
import { C10U07_META, C10U07_LESSONS, C10U07_DATA, C10U07_QUIZ } from "./c10u07/index";
import { C10U08_META, C10U08_LESSONS, C10U08_DATA, C10U08_QUIZ } from "./c10u08/index";

export type { UnitCatalog };
export type C10UnitCatalog = UnitCatalog;

export const C10_UNIT_CATALOG: Record<string, UnitCatalog> = {
  c10u01: buildUnit(C10U01_META, C10U01_LESSONS, C10U01_DATA, C10U01_QUIZ),
  c10u02: buildUnit(C10U02_META, C10U02_LESSONS, C10U02_DATA, C10U02_QUIZ),
  c10u03: buildUnit(C10U03_META, C10U03_LESSONS, C10U03_DATA, C10U03_QUIZ),
  c10u04: buildUnit(C10U04_META, C10U04_LESSONS, C10U04_DATA, C10U04_QUIZ),
  // C10U05/C10U06 export their LESSONS as const (readonly); spread to the
  // mutable array shape buildUnit() expects.
  c10u05: buildUnit(C10U05_META, [...C10U05_LESSONS], C10U05_DATA, C10U05_QUIZ),
  c10u06: buildUnit(C10U06_META, [...C10U06_LESSONS], C10U06_DATA, C10U06_QUIZ),
  c10u07: buildUnit(C10U07_META, C10U07_LESSONS, C10U07_DATA, C10U07_QUIZ),
  c10u08: buildUnit(C10U08_META, C10U08_LESSONS, C10U08_DATA, C10U08_QUIZ),
};

export const C10_ALL_UNITS: UnitCatalog[] = [
  C10_UNIT_CATALOG.c10u01,
  C10_UNIT_CATALOG.c10u02,
  C10_UNIT_CATALOG.c10u03,
  C10_UNIT_CATALOG.c10u04,
  C10_UNIT_CATALOG.c10u05,
  C10_UNIT_CATALOG.c10u06,
  C10_UNIT_CATALOG.c10u07,
  C10_UNIT_CATALOG.c10u08,
];

export const C10_ALL_UNIT_IDS: string[] = C10_ALL_UNITS.map((u) => u.meta.unitId);

export function getC10Unit(unitId: string): UnitCatalog | undefined {
  return C10_UNIT_CATALOG[unitId];
}

export function getC10UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getC10Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/10 course page — the Mathematics 10C
// counterpart of GRADE6_UNITS in data/u04.ts, derived from the C10 units'
// META data above (short outcome codes and one-line notes per unit).
export const GRADE10C_UNITS: UnitInfo[] = [
  { id: "c10u01", title: C10U01_META.title, outcomes: "M1", lessons: C10U01_LESSONS.length, notes: "SI and imperial linear measurement with referents; converting within and between systems with factors provided; perimeter, circumference and composite perimeters" },
  { id: "c10u02", title: C10U02_META.title, outcomes: "M2", lessons: C10U02_LESSONS.length, notes: "Surface area of right prisms, pyramids, cylinders, cones and spheres; volume of the same solids, including composite objects" },
  { id: "c10u03", title: C10U03_META.title, outcomes: "M4", lessons: C10U03_LESSONS.length, notes: "Primary trigonometric ratios from similar right triangles; finding sides and angles with inverse ratios; angles of elevation and depression; solving complete right triangles" },
  { id: "c10u04", title: C10U04_META.title, outcomes: "AN1, AN2", lessons: C10U04_LESSONS.length, notes: "Prime factorization, greatest common factor and lowest common multiple; perfect squares and cubes and their roots; irrational numbers and ordering real numbers" },
  { id: "c10u05", title: C10U05_META.title, outcomes: "AN3", lessons: C10U05_LESSONS.length, notes: "Exponent laws for products, quotients and powers; the zero exponent and negative integral exponents; rational exponents as roots; simplifying expressions" },
  { id: "c10u06", title: C10U06_META.title, outcomes: "AN4, AN5", lessons: C10U06_LESSONS.length, notes: "Multiplying polynomials up to the trinomial ceiling; factoring a common factor, x² + bx + c, ax² + bx + c (a ≠ 1) and difference of squares" },
  { id: "c10u07", title: C10U07_META.title, outcomes: "RF1–RF8", lessons: C10U07_LESSONS.length, notes: "Graphs that tell a story; relations and functions; slope as rate of change and parallel/perpendicular slopes; intercepts, domain and range; three forms of a line; function notation" },
  { id: "c10u08", title: C10U08_META.title, outcomes: "RF9", lessons: C10U08_LESSONS.length, notes: "Systems of two linear equations solved graphically, by substitution and by elimination; zero, one or infinitely many solutions; systems in context" },
];
