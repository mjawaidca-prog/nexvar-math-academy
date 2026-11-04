// Catalog registry for Grade 1 units G1U01–G1U14 — the Grade 1 mirror of
// data/catalog.ts. Each unit module under data/g1u<NN>/ exports
// META / LESSONS / DATA / QUIZ in the same shape as the Grade 6 units;
// this file normalises them with the same buildUnit() used for Grade 6
// and serves the /g1/* routes and the /grades/1 course page.
import type { Lesson } from "./u04";
import type { UnitInfo } from "./u04";
import { buildUnit, type UnitCatalog } from "./catalog";
import { G1U01_META, G1U01_LESSONS, G1U01_DATA, G1U01_QUIZ } from "./g1u01/index";
import { G1U02_META, G1U02_LESSONS, G1U02_DATA, G1U02_QUIZ } from "./g1u02/index";
import { G1U03_META, G1U03_LESSONS, G1U03_DATA, G1U03_QUIZ } from "./g1u03/index";
import { G1U04_META, G1U04_LESSONS, G1U04_DATA, G1U04_QUIZ } from "./g1u04/index";
import { G1U05_META, G1U05_LESSONS, G1U05_DATA, G1U05_QUIZ } from "./g1u05/index";
import { G1U06_META, G1U06_LESSONS, G1U06_DATA, G1U06_QUIZ } from "./g1u06/index";
import { G1U07_META, G1U07_LESSONS, G1U07_DATA, G1U07_QUIZ } from "./g1u07/index";
import { G1U08_META, G1U08_LESSONS, G1U08_DATA, G1U08_QUIZ } from "./g1u08/index";
import { G1U09_META, G1U09_LESSONS, G1U09_DATA, G1U09_QUIZ } from "./g1u09/index";
import { G1U10_META, G1U10_LESSONS, G1U10_DATA, G1U10_QUIZ } from "./g1u10/index";
import { G1U11_META, G1U11_LESSONS, G1U11_DATA, G1U11_QUIZ } from "./g1u11/index";
import { G1U12_META, G1U12_LESSONS, G1U12_DATA, G1U12_QUIZ } from "./g1u12/index";
import { G1U13_META, G1U13_LESSONS, G1U13_DATA, G1U13_QUIZ } from "./g1u13/index";
import { G1U14_META, G1U14_LESSONS, G1U14_DATA, G1U14_QUIZ } from "./g1u14/index";

export type { UnitCatalog };
export type G1UnitCatalog = UnitCatalog;

export const G1_UNIT_CATALOG: Record<string, UnitCatalog> = {
  g1u01: buildUnit(G1U01_META, G1U01_LESSONS, G1U01_DATA, G1U01_QUIZ),
  g1u02: buildUnit(G1U02_META, G1U02_LESSONS, G1U02_DATA, G1U02_QUIZ),
  g1u03: buildUnit(G1U03_META, G1U03_LESSONS, G1U03_DATA, G1U03_QUIZ),
  g1u04: buildUnit(G1U04_META, G1U04_LESSONS, G1U04_DATA, G1U04_QUIZ),
  g1u05: buildUnit(G1U05_META, G1U05_LESSONS, G1U05_DATA, G1U05_QUIZ),
  g1u06: buildUnit(G1U06_META, G1U06_LESSONS, G1U06_DATA, G1U06_QUIZ),
  g1u07: buildUnit(G1U07_META, G1U07_LESSONS, G1U07_DATA, G1U07_QUIZ),
  g1u08: buildUnit(G1U08_META, G1U08_LESSONS, G1U08_DATA, G1U08_QUIZ),
  g1u09: buildUnit(G1U09_META, G1U09_LESSONS, G1U09_DATA, G1U09_QUIZ),
  g1u10: buildUnit(G1U10_META, G1U10_LESSONS, G1U10_DATA, G1U10_QUIZ),
  g1u11: buildUnit(G1U11_META, G1U11_LESSONS, G1U11_DATA, G1U11_QUIZ),
  g1u12: buildUnit(G1U12_META, G1U12_LESSONS, G1U12_DATA, G1U12_QUIZ),
  g1u13: buildUnit(G1U13_META, G1U13_LESSONS, G1U13_DATA, G1U13_QUIZ),
  g1u14: buildUnit(G1U14_META, G1U14_LESSONS, G1U14_DATA, G1U14_QUIZ),
};

export const G1_ALL_UNITS: UnitCatalog[] = [
  G1_UNIT_CATALOG.g1u01,
  G1_UNIT_CATALOG.g1u02,
  G1_UNIT_CATALOG.g1u03,
  G1_UNIT_CATALOG.g1u04,
  G1_UNIT_CATALOG.g1u05,
  G1_UNIT_CATALOG.g1u06,
  G1_UNIT_CATALOG.g1u07,
  G1_UNIT_CATALOG.g1u08,
  G1_UNIT_CATALOG.g1u09,
  G1_UNIT_CATALOG.g1u10,
  G1_UNIT_CATALOG.g1u11,
  G1_UNIT_CATALOG.g1u12,
  G1_UNIT_CATALOG.g1u13,
  G1_UNIT_CATALOG.g1u14,
];

export const G1_ALL_UNIT_IDS: string[] = G1_ALL_UNITS.map((u) => u.meta.unitId);

export function getG1Unit(unitId: string): UnitCatalog | undefined {
  return G1_UNIT_CATALOG[unitId];
}

export function getG1UnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: Lesson; content: UnitCatalog["data"][string] } | undefined {
  const unit = getG1Unit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

// Display list for the /grades/1 course page — the Grade 1 counterpart of
// GRADE6_UNITS in data/u04.ts, derived from the G1 units' META data above
// (short outcome codes and one-line notes per unit).
export const GRADE1_UNITS: UnitInfo[] = [
  { id: "g1u01", title: G1U01_META.title, outcomes: "1N1", lessons: G1U01_LESSONS.length, notes: "Quantities to 20 shown with objects, pictures, words and numerals; zero — when there are none; counting so each number includes the ones before" },
  { id: "g1u02", title: G1U02_META.title, outcomes: "1N1", lessons: G1U02_LESSONS.length, notes: "Counting forward to 100 from any number and back from 20 to 0; skip counting from 0 — by 2s to 20 and by 5s and 10s to 100" },
  { id: "g1u03", title: G1U03_META.title, outcomes: "1N1", lessons: G1U03_LESSONS.length, notes: "Seeing quantities to 10 at a glance; comparing with more, fewer and the same, using = and ≠ only; sharing fairly by splitting into equal groups" },
  { id: "g1u04", title: G1U04_META.title, outcomes: "1N2", lessons: G1U04_LESSONS.length, notes: "Numbers from 10 to 20 as ten and some more; pairs of numbers that make 10" },
  { id: "g1u05", title: G1U05_META.title, outcomes: "1N2", lessons: G1U05_LESSONS.length, notes: "Adding within 20 — joining, part-part-whole and counting on; facts with addends to 10 recalled, sums to 20 built with strategies" },
  { id: "g1u06", title: G1U06_META.title, outcomes: "1N2", lessons: G1U06_LESSONS.length, notes: "Subtracting within 20 — taking away, comparing two quantities and finding the missing part" },
  { id: "g1u07", title: G1U07_META.title, outcomes: "1N2", lessons: G1U07_LESSONS.length, notes: "Missing numbers in addition and subtraction sentences; fact families that use the same three numbers" },
  { id: "g1u08", title: G1U08_META.title, outcomes: "1N3", lessons: G1U08_LESSONS.length, notes: "One-half in words only — two equal parts of one whole; one-half of even sets up to 10" },
  { id: "g1u09", title: G1U09_META.title, outcomes: "1G1", lessons: G1U09_LESSONS.length, notes: "Squares, circles, rectangles and triangles; sorting and describing shapes by one attribute" },
  { id: "g1u10", title: G1U10_META.title, outcomes: "1G1", lessons: G1U10_LESSONS.length, notes: "Cubes, prisms, cylinders, spheres, pyramids and cones in the world around us; finding a line of symmetry" },
  { id: "g1u11", title: G1U11_META.title, outcomes: "1M1", lessons: G1U11_LESSONS.length, notes: "Comparing length, size and how much something holds by matching directly — longer, shorter, taller, holds more; no units of measure yet" },
  { id: "g1u12", title: G1U12_META.title, outcomes: "1P1", lessons: G1U12_LESSONS.length, notes: "Repeating patterns with a core of up to four elements; copying, extending and fixing patterns" },
  { id: "g1u13", title: G1U13_META.title, outcomes: "1T1", lessons: G1U13_LESSONS.length, notes: "Time told as cycles — routines in a day, days of the week starting with Sunday, and the seasons; no clocks yet" },
  { id: "g1u14", title: G1U14_META.title, outcomes: "1ST1", lessons: G1U14_LESSONS.length, notes: "Asking a wondering that data can answer, gathering the answers, and showing them in concrete graphs and pictographs" },
];
