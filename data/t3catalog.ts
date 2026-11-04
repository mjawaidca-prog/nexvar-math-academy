// Catalog registry for Mathematics 10-3 units T3U01–T3U11 — the Grade 10
// (10-3) mirror of data/catalog.ts. Each unit module under data/t3u<NN>/
// exports META / LESSONS / DATA / QUIZ in the same shape as the Grade 6
// units; this file normalises them with the same buildUnit() used for
// Grade 6 and serves the /t3/* routes and the /grades/10 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { T3U01_META, T3U01_LESSONS, T3U01_DATA, T3U01_QUIZ } from "./t3u01/index";
import { T3U02_META, T3U02_LESSONS, T3U02_DATA, T3U02_QUIZ } from "./t3u02/index";
import { T3U03_META, T3U03_LESSONS, T3U03_DATA, T3U03_QUIZ } from "./t3u03/index";
import { T3U04_META, T3U04_LESSONS, T3U04_DATA, T3U04_QUIZ } from "./t3u04/index";
import { T3U05_META, T3U05_LESSONS, T3U05_DATA, T3U05_QUIZ } from "./t3u05/index";
import { T3U06_META, T3U06_LESSONS, T3U06_DATA, T3U06_QUIZ } from "./t3u06/index";
import { T3U07_META, T3U07_LESSONS, T3U07_DATA, T3U07_QUIZ } from "./t3u07/index";
import { T3U08_META, T3U08_LESSONS, T3U08_DATA, T3U08_QUIZ } from "./t3u08/index";
import { T3U09_META, T3U09_LESSONS, T3U09_DATA, T3U09_QUIZ } from "./t3u09/index";
import { T3U10_META, T3U10_LESSONS, T3U10_DATA, T3U10_QUIZ } from "./t3u10/index";
import { T3U11_META, T3U11_LESSONS, T3U11_DATA, T3U11_QUIZ } from "./t3u11/index";

export type { UnitCatalog };
export type T3UnitCatalog = UnitCatalog;

export const T3_UNIT_CATALOG: Record<string, UnitCatalog> = {
  t3u01: buildUnit(T3U01_META, T3U01_LESSONS, T3U01_DATA, T3U01_QUIZ),
  t3u02: buildUnit(T3U02_META, T3U02_LESSONS, T3U02_DATA, T3U02_QUIZ),
  t3u03: buildUnit(T3U03_META, T3U03_LESSONS, T3U03_DATA, T3U03_QUIZ),
  t3u04: buildUnit(T3U04_META, T3U04_LESSONS, T3U04_DATA, T3U04_QUIZ),
  t3u05: buildUnit(T3U05_META, T3U05_LESSONS, T3U05_DATA, T3U05_QUIZ),
  t3u06: buildUnit(T3U06_META, T3U06_LESSONS, T3U06_DATA, T3U06_QUIZ),
  t3u07: buildUnit(T3U07_META, T3U07_LESSONS, T3U07_DATA, T3U07_QUIZ),
  t3u08: buildUnit(T3U08_META, T3U08_LESSONS, T3U08_DATA, T3U08_QUIZ),
  t3u09: buildUnit(T3U09_META, T3U09_LESSONS, T3U09_DATA, T3U09_QUIZ),
  t3u10: buildUnit(T3U10_META, T3U10_LESSONS, T3U10_DATA, T3U10_QUIZ),
  t3u11: buildUnit(T3U11_META, T3U11_LESSONS, T3U11_DATA, T3U11_QUIZ),
};

export const T3_ALL_UNITS: UnitCatalog[] = [
  T3_UNIT_CATALOG.t3u01,
  T3_UNIT_CATALOG.t3u02,
  T3_UNIT_CATALOG.t3u03,
  T3_UNIT_CATALOG.t3u04,
  T3_UNIT_CATALOG.t3u05,
  T3_UNIT_CATALOG.t3u06,
  T3_UNIT_CATALOG.t3u07,
  T3_UNIT_CATALOG.t3u08,
  T3_UNIT_CATALOG.t3u09,
  T3_UNIT_CATALOG.t3u10,
  T3_UNIT_CATALOG.t3u11,
];

export const T3_ALL_UNIT_IDS: string[] = T3_ALL_UNITS.map((u) => u.meta.unitId);

export function getT3Unit(unitId: string): UnitCatalog | undefined {
  return T3_UNIT_CATALOG[unitId];
}

export function getT3UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getT3Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/10 course page — the Mathematics 10-3
// counterpart of GRADE6_UNITS in data/u04.ts, derived from the T3 units'
// META data above (short outcome codes and one-line notes per unit).
export const GRADE10_3_UNITS: UnitInfo[] = [
  { id: "t3u01", title: T3U01_META.title, outcomes: "M1", lessons: T3U01_LESSONS.length, notes: "The SI system built on base ten — the six prefixes, milli to kilo; SI units and relationships for length, area, volume, capacity, mass and temperature; converting within SI" },
  { id: "t3u02", title: T3U02_META.title, outcomes: "M2", lessons: T3U02_LESSONS.length, notes: "Imperial units, relationships and fractions; American vs British imperial capacity — the gallon is not the gallon; converting within imperial and approximating both ways" },
  { id: "t3u03", title: T3U03_META.title, outcomes: "M3", lessons: T3U03_LESSONS.length, notes: "Referents and estimating linear measurements; measuring well — inside and outside diameters, midpoints; perimeter and circumference problems; measurement arithmetic clinic" },
  { id: "t3u04", title: T3U04_META.title, outcomes: "M4", lessons: T3U04_LESSONS.length, notes: "Area referents and grid estimates; area of regular, composite and irregular 2-D shapes including circles; converting area units; surface area of right cylinders and cones" },
  { id: "t3u05", title: T3U05_META.title, outcomes: "G2", lessons: T3U05_LESSONS.length, notes: "Verifying the Pythagorean theorem and why right triangles only; finding a missing side, with isolating a variable threaded through; Pythagoras on the job" },
  { id: "t3u06", title: T3U06_META.title, outcomes: "G3", lessons: T3U06_LESSONS.length, notes: "Similar convex polygons — corresponding sides and angles; scale, indirect measurement and nested right triangles" },
  { id: "t3u07", title: T3U07_META.title, outcomes: "G4", lessons: T3U07_LESSONS.length, notes: "Trigonometric ratios born from similar right triangles; sine, cosine and tangent to find a side; finding an angle and solving job-site problems" },
  { id: "t3u08", title: T3U08_META.title, outcomes: "G5, G6", lessons: T3U08_LESSONS.length, notes: "Angle pairs from parallel, perpendicular and transversal lines; drawing, replicating and constructing angles, including reflex angles" },
  { id: "t3u09", title: T3U09_META.title, outcomes: "N1", lessons: T3U09_LESSONS.length, notes: "Unit pricing and the best buy; percent increase and decrease in pricing; currency exchange — buy rate vs sell rate" },
  { id: "t3u10", title: T3U10_META.title, outcomes: "N2", lessons: T3U10_LESSONS.length, notes: "Wages, salary and contract pay; commissions, piecework, tips, overtime and bonuses; deductions and net pay" },
  { id: "t3u11", title: T3U11_META.title, outcomes: "G1", lessons: T3U11_LESSONS.length, notes: "Solving spatial puzzles with strategies that work — model, list, work backward; find the error and create your own variation" },
];
