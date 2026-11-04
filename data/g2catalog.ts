// Catalog registry for Grade 2 units G2U01–G2U11 — the Grade 2 mirror of
// data/catalog.ts. Each unit module under data/g2u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g2/* routes and the /grades/2 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G2U01_META, G2U01_LESSONS, G2U01_DATA, G2U01_QUIZ } from "./g2u01/index";
import { G2U02_META, G2U02_LESSONS, G2U02_DATA, G2U02_QUIZ } from "./g2u02/index";
import { G2U03_META, G2U03_LESSONS, G2U03_DATA, G2U03_QUIZ } from "./g2u03/index";
import { G2U04_META, G2U04_LESSONS, G2U04_DATA, G2U04_QUIZ } from "./g2u04/index";
import { G2U05_META, G2U05_LESSONS, G2U05_DATA, G2U05_QUIZ } from "./g2u05/index";
import { G2U06_META, G2U06_LESSONS, G2U06_DATA, G2U06_QUIZ } from "./g2u06/index";
import { G2U07_META, G2U07_LESSONS, G2U07_DATA, G2U07_QUIZ } from "./g2u07/index";
import { G2U08_META, G2U08_LESSONS, G2U08_DATA, G2U08_QUIZ } from "./g2u08/index";
import { G2U09_META, G2U09_LESSONS, G2U09_DATA, G2U09_QUIZ } from "./g2u09/index";
import { G2U10_META, G2U10_LESSONS, G2U10_DATA, G2U10_QUIZ } from "./g2u10/index";
import { G2U11_META, G2U11_LESSONS, G2U11_DATA, G2U11_QUIZ } from "./g2u11/index";

export type { UnitCatalog };
export type G2UnitCatalog = UnitCatalog;

export const G2_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g2u01: buildUnit(G2U01_META, G2U01_LESSONS, G2U01_DATA, G2U01_QUIZ),
  g2u02: buildUnit(G2U02_META, G2U02_LESSONS, G2U02_DATA, G2U02_QUIZ),
  g2u03: buildUnit(G2U03_META, G2U03_LESSONS, G2U03_DATA, G2U03_QUIZ),
  g2u04: buildUnit(G2U04_META, G2U04_LESSONS, G2U04_DATA, G2U04_QUIZ),
  g2u05: buildUnit(G2U05_META, G2U05_LESSONS, G2U05_DATA, G2U05_QUIZ),
  g2u06: buildUnit(G2U06_META, G2U06_LESSONS, G2U06_DATA, G2U06_QUIZ),
  g2u07: buildUnit(G2U07_META, G2U07_LESSONS, G2U07_DATA, G2U07_QUIZ),
  g2u08: buildUnit(G2U08_META, G2U08_LESSONS, G2U08_DATA, G2U08_QUIZ),
  g2u09: buildUnit(G2U09_META, G2U09_LESSONS, G2U09_DATA, G2U09_QUIZ),
  g2u10: buildUnit(G2U10_META, G2U10_LESSONS, G2U10_DATA, G2U10_QUIZ),
  g2u11: buildUnit(G2U11_META, G2U11_LESSONS, G2U11_DATA, G2U11_QUIZ),
};

export const G2_ALL_UNITS: UnitCatalog[] = [
  G2_UNIT_CATALOG.g2u01,
  G2_UNIT_CATALOG.g2u02,
  G2_UNIT_CATALOG.g2u03,
  G2_UNIT_CATALOG.g2u04,
  G2_UNIT_CATALOG.g2u05,
  G2_UNIT_CATALOG.g2u06,
  G2_UNIT_CATALOG.g2u07,
  G2_UNIT_CATALOG.g2u08,
  G2_UNIT_CATALOG.g2u09,
  G2_UNIT_CATALOG.g2u10,
  G2_UNIT_CATALOG.g2u11,
];

export const G2_ALL_UNIT_IDS: string[] = G2_ALL_UNITS.map((u) => u.meta.unitId);

export function getG2Unit(unitId: string): UnitCatalog | undefined {
  return G2_UNIT_CATALOG[unitId];
}

export function getG2UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG2Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/2 course page — the Grade 2 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G2 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE2_UNITS: UnitInfo[] = [
  { id: "g2u01", title: G2U01_META.title, outcomes: "2N1", lessons: G2U01_LESSONS.length, notes: "Quantities and place value to 1000 — hundreds, tens and ones; counting by 1s forward and backward from any number" },
  { id: "g2u02", title: G2U02_META.title, outcomes: "2N1", lessons: G2U02_LESSONS.length, notes: "Skip counting by 20s, 25s and 50s from 0 and by 2s and 10s from any number; counting money — coins in cents, loonies and toonies in dollars" },
  { id: "g2u03", title: G2U03_META.title, outcomes: "2N1", lessons: G2U03_LESSONS.length, notes: "Even and odd numbers, sorted out by sharing into two equal groups — nothing left over, or exactly one left over" },
  { id: "g2u04", title: G2U04_META.title, outcomes: "2N1", lessons: G2U04_LESSONS.length, notes: "Comparing and ordering numbers to 1000 with <, > and =; estimating how many against a known benchmark" },
  { id: "g2u05", title: G2U05_META.title, outcomes: "2N2", lessons: G2U05_LESSONS.length, notes: "Adding and subtracting within 100 with strategies such as making tens and using doubles — no standard algorithm required; facts with addends to 10 recalled" },
  { id: "g2u06", title: G2U06_META.title, outcomes: "2N3", lessons: G2U06_LESSONS.length, notes: "Unit fractions only — one equal part of exactly one whole, denominators to 10; comparing unit fractions and building one whole" },
  { id: "g2u07", title: G2U07_META.title, outcomes: "2G1", lessons: G2U07_LESSONS.length, notes: "2-D shapes and 3-D objects described and sorted by a single attribute — sides, vertices, faces and curved surfaces" },
  { id: "g2u08", title: G2U08_META.title, outcomes: "2M1", lessons: G2U08_LESSONS.length, notes: "Length only — the centimetre is the only standard unit (no metres yet); measuring and comparing lengths directly" },
  { id: "g2u09", title: G2U09_META.title, outcomes: "2P1", lessons: G2U09_LESSONS.length, notes: "Repeating patterns with a core of up to four elements; finding the core, extending, fixing and creating patterns" },
  { id: "g2u10", title: G2U10_META.title, outcomes: "2T1", lessons: G2U10_LESSONS.length, notes: "Durations and calendar time — how long things take, days, weeks, months and the seasons; no clock reading yet" },
  { id: "g2u11", title: G2U11_META.title, outcomes: "2ST1", lessons: G2U11_LESSONS.length, notes: "First-hand data gathered and shown in one-to-one pictographs, bar graphs and dot plots; reading what the data says" },
];
